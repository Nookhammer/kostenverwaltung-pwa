// @ts-nocheck
type Role = "admin" | "editor" | "viewer";

type SessionUser = {
  id: string;
  username: string;
  displayName: string;
  role: Role;
  projectIds: string[];
  active: boolean;
  salt: string;
  passwordHash: string;
  mustChangePassword: boolean;
};

type PasswordHashResult = {
  saltHex: string;
  digestHex: string;
};

type AppData = {
  projects: Record<string, unknown>[];
  budgets: Record<string, unknown>[];
  investments: Record<string, unknown>[];
  items: Record<string, unknown>[];
  accounts: Record<string, unknown>[];
  bookings: Record<string, unknown>[];
  offers: Record<string, unknown>[];
  todos: Record<string, unknown>[];
  [key: string]: unknown;
};

type Env = {
  DB: any;
  UPLOADS?: any;
  INITIAL_ADMIN_USERNAME?: string;
  INITIAL_ADMIN_PASSWORD?: string;
  R2_MAX_STORAGE_BYTES?: string;
};

const COLLECTIONS = ["projects", "budgets", "investments", "items", "accounts", "bookings", "offers", "todos"] as const;
const ROLES = new Set<Role>(["admin", "editor", "viewer"]);
const MAX_UPLOAD_SIZE = 20_000_000;
const ALLOWED_UPLOAD_TYPES = {
  "application/pdf": ".pdf",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "text/plain": ".txt",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
};

let schemaReadyPromise: Promise<void> | undefined;

export async function onRequest(context: any) {
  const { request, env } = context;
  await ensureSchema(env);
  await ensureBootstrapAdmin(env);

  const url = new URL(request.url);
  const path = url.pathname;

  try {
    if (request.method === "GET" && path === "/api/auth/me") {
      const user = await requireAuth(request, env);
      if (!user) return json({ error: "Anmeldung erforderlich" }, 401);
      return json({ user: publicUser(user) });
    }

    if (request.method === "POST" && path === "/api/auth/login") {
      return handleLogin(request, env);
    }

    if (request.method === "POST" && path === "/api/auth/logout") {
      return handleLogout(request, env);
    }

    if (request.method === "GET" && path === "/api/users") {
      const auth = await requireAuth(request, env, new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      const users = await listUsers(env);
      return json({ users: users.map(publicUser) });
    }

    if (request.method === "POST" && path === "/api/users") {
      const auth = await requireAuth(request, env, new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      return handleCreateUser(request, env);
    }

    if (request.method === "PUT" && path.startsWith("/api/users/")) {
      const auth = await requireAuth(request, env, new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      const userId = path.replace("/api/users/", "");
      return handleUpdateUser(request, env, userId, auth);
    }

    if (request.method === "DELETE" && path.startsWith("/api/users/")) {
      const auth = await requireAuth(request, env, new Set(["admin"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      const userId = path.replace("/api/users/", "");
      return handleDeleteUser(env, userId);
    }

    if (request.method === "GET" && path === "/api/user-options") {
      const auth = await requireAuth(request, env);
      if (!auth) return json({ error: "Anmeldung erforderlich" }, 401);
      const users = await listUsers(env);
      return json({ users: users.filter((entry) => entry.active).map(publicUser) });
    }

    if (request.method === "GET" && path === "/api/data") {
      const auth = await requireAuth(request, env);
      if (!auth) return json({ error: "Anmeldung erforderlich" }, 401);
      const state = await readAppState(env);
      return json({ data: filterData(state.data, auth), persisted: true, revision: state.revision });
    }

    if (request.method === "PUT" && path === "/api/data") {
      const auth = await requireAuth(request, env, new Set(["admin", "editor"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      return handleSaveData(request, env, auth);
    }

    if (request.method === "POST" && path === "/api/uploads") {
      const auth = await requireAuth(request, env, new Set(["admin", "editor"]));
      if (!auth) return json({ error: "Keine Berechtigung" }, 403);
      return handleCreateUpload(request, env, auth);
    }

    if (path.startsWith("/api/uploads/")) {
      const auth = await requireAuth(request, env);
      if (!auth) return json({ error: "Anmeldung erforderlich" }, 401);
      const filename = path.replace("/api/uploads/", "");

      if (request.method === "GET") {
        return handleGetUpload(env, auth, filename);
      }
      if (request.method === "DELETE") {
        if (!["admin", "editor"].includes(auth.role)) {
          return json({ error: "Keine Berechtigung" }, 403);
        }
        return handleDeleteUpload(env, auth, filename);
      }
    }

    return new Response("Not Found", { status: 404 });
  } catch (error) {
    return json({ error: String(error?.message || error) }, 400);
  }
}

async function ensureSchema(env: Env) {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS users (
          id TEXT PRIMARY KEY,
          username TEXT NOT NULL UNIQUE,
          display_name TEXT NOT NULL,
          role TEXT NOT NULL,
          project_ids_json TEXT NOT NULL DEFAULT '[]',
          active INTEGER NOT NULL DEFAULT 1,
          salt TEXT NOT NULL,
          password_hash TEXT NOT NULL,
          must_change_password INTEGER NOT NULL DEFAULT 1,
          created_at TEXT NOT NULL
        )
      `).run();

      await env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS sessions (
          token TEXT PRIMARY KEY,
          user_id TEXT NOT NULL,
          expires_at TEXT NOT NULL
        )
      `).run();

      await env.DB.prepare(`
        CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at)
      `).run();

      await env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS app_state (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          data_json TEXT NOT NULL,
          updated_at TEXT NOT NULL
        )
      `).run();

      await env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS upload_meta (
          filename TEXT PRIMARY KEY,
          owner_user_id TEXT NOT NULL,
          content_type TEXT NOT NULL,
          original_name TEXT NOT NULL,
          size INTEGER NOT NULL,
          created_at TEXT NOT NULL
        )
      `).run();
    })();
  }
  await schemaReadyPromise;
}

async function ensureBootstrapAdmin(env: Env) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS count FROM users").first();
  if (Number(row?.count || 0) > 0) return;

  const username = (env.INITIAL_ADMIN_USERNAME || "admin").trim();
  const password = (env.INITIAL_ADMIN_PASSWORD || "ChangeMe123!").trim();
  const { saltHex, digestHex } = await passwordHash(password);

  await env.DB.prepare(`
    INSERT INTO users (id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password, created_at)
    VALUES (?1, ?2, ?3, 'admin', '[]', 1, ?4, ?5, 1, ?6)
  `)
    .bind(`user-${crypto.randomUUID().replaceAll("-", "")}`, username, "Administrator", saltHex, digestHex, new Date().toISOString())
    .run();

  console.log("Bootstrap admin created. Set INITIAL_ADMIN_PASSWORD secret for production.");
}

async function handleLogin(request: Request, env: Env) {
  const payload = await readJsonBody(request);
  const username = String(payload.username || "").trim().toLowerCase();
  const password = String(payload.password || "");

  const row = await env.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    WHERE lower(username) = ?1
    LIMIT 1
  `)
    .bind(username)
    .first();

  const user = rowToUser(row);
  if (!user || !user.active) {
    return json({ error: "Benutzername oder Passwort ist falsch" }, 401);
  }

  const ok = await verifyPassword(password, user);
  if (!ok) {
    return json({ error: "Benutzername oder Passwort ist falsch" }, 401);
  }

  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString();

  await env.DB.prepare("INSERT INTO sessions (token, user_id, expires_at) VALUES (?1, ?2, ?3)")
    .bind(token, user.id, expiresAt)
    .run();

  const cookieSecure = new URL(request.url).protocol === "https:" ? "; Secure" : "";

  return json(
    { user: publicUser(user) },
    200,
    {
      "Set-Cookie": `kontur_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200${cookieSecure}`,
    }
  );
}

async function handleLogout(request: Request, env: Env) {
  const token = sessionToken(request);
  if (token) {
    await env.DB.prepare("DELETE FROM sessions WHERE token = ?1").bind(token).run();
  }
  const cookieSecure = new URL(request.url).protocol === "https:" ? "; Secure" : "";

  return json(
    { loggedOut: true },
    200,
    { "Set-Cookie": `kontur_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${cookieSecure}` }
  );
}

async function listUsers(env: Env) {
  const result = await env.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    ORDER BY username
  `).all();
  return (result.results || []).map(rowToUser);
}

async function handleCreateUser(request: Request, env: Env) {
  const payload = await readJsonBody(request);
  const username = String(payload.username || "").trim();
  if (username.length < 3) throw new Error("Benutzername ist ungueltig oder bereits vergeben");

  const exists = await env.DB.prepare("SELECT 1 FROM users WHERE lower(username) = ?1 LIMIT 1")
    .bind(username.toLowerCase())
    .first();
  if (exists) throw new Error("Benutzername ist ungueltig oder bereits vergeben");

  const password = String(payload.password || "");
  if (password.length < 8) throw new Error("Das Passwort muss mindestens 8 Zeichen lang sein");

  const role = String(payload.role || "viewer");
  if (!ROLES.has(role)) throw new Error("Ungueltige Rolle");

  const { saltHex, digestHex } = await passwordHash(password);
  const user = {
    id: `user-${crypto.randomUUID().replaceAll("-", "")}`,
    username,
    displayName: String(payload.displayName || username).trim() || username,
    role,
    projectIds: sanitizeProjectIds(payload.projectIds),
    active: true,
    salt: saltHex,
    passwordHash: digestHex,
    mustChangePassword: false,
  };

  await env.DB.prepare(`
    INSERT INTO users (id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password, created_at)
    VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
  `)
    .bind(
      user.id,
      user.username,
      user.displayName,
      user.role,
      JSON.stringify(user.projectIds),
      user.active ? 1 : 0,
      user.salt,
      user.passwordHash,
      user.mustChangePassword ? 1 : 0,
      new Date().toISOString()
    )
    .run();

  return json({ user: publicUser(user) }, 201);
}

async function handleUpdateUser(request: Request, env: Env, userId: string, actingUser: SessionUser) {
  const payload = await readJsonBody(request);
  const existingRow = await env.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    WHERE id = ?1
  `)
    .bind(userId)
    .first();

  if (!existingRow) return new Response("Not Found", { status: 404 });

  const user = rowToUser(existingRow);
  const role = payload.role ? String(payload.role) : user.role;
  if (!ROLES.has(role)) throw new Error("Ungueltige Rolle");

  const active = typeof payload.active === "boolean" ? payload.active : user.active;
  if (user.id === actingUser.id && (role !== "admin" || !active)) {
    throw new Error("Die eigene Administratorrolle kann nicht deaktiviert werden");
  }

  const displayName = String(payload.displayName || user.displayName).trim() || user.displayName;
  const projectIds = payload.projectIds ? sanitizeProjectIds(payload.projectIds) : user.projectIds;

  let salt = user.salt;
  let passwordHash = user.passwordHash;
  let mustChangePassword = user.mustChangePassword;
  const password = String(payload.password || "");
  if (password) {
    if (password.length < 8) throw new Error("Das Passwort muss mindestens 8 Zeichen lang sein");
    const hashed = await passwordHashFn(password);
    salt = hashed.saltHex;
    passwordHash = hashed.digestHex;
    mustChangePassword = false;
  }

  await env.DB.prepare(`
    UPDATE users
    SET display_name = ?2,
        role = ?3,
        project_ids_json = ?4,
        active = ?5,
        salt = ?6,
        password_hash = ?7,
        must_change_password = ?8
    WHERE id = ?1
  `)
    .bind(
      user.id,
      displayName,
      role,
      JSON.stringify(projectIds),
      active ? 1 : 0,
      salt,
      passwordHash,
      mustChangePassword ? 1 : 0
    )
    .run();

  return json({
    user: {
      id: user.id,
      username: user.username,
      displayName,
      role,
      projectIds,
      active,
      mustChangePassword,
    },
  });
}

async function handleDeleteUser(env: Env, userId: string) {
  const existingRow = await env.DB.prepare(`
    SELECT id, username, display_name, role, project_ids_json, active, salt, password_hash, must_change_password
    FROM users
    WHERE id = ?1
  `)
    .bind(userId)
    .first();

  if (!existingRow) return new Response("Not Found", { status: 404 });

  const user = rowToUser(existingRow);
  if (user.role === "admin" || user.username.toLowerCase() === "admin") {
    return json({ error: "Admin-Benutzer kann nicht geloescht werden" }, 400);
  }

  await env.DB.prepare("DELETE FROM users WHERE id = ?1").bind(user.id).run();
  await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?1").bind(user.id).run();
  return json({ deleted: true, userId: user.id });
}

async function handleSaveData(request: Request, env: Env, user: SessionUser) {
  const clientRevision = request.headers.get("If-Match-Revision") || "";
  const current = await readAppState(env);
  if (clientRevision && clientRevision !== current.revision) {
    return json({
      saved: false,
      error: "SYNC_CONFLICT",
      data: filterData(current.data, user),
      revision: current.revision,
    }, 409);
  }

  const incoming = await readJsonBody(request);
  validateData(incoming);

  const existing = current.data;
  const merged = mergeData(existing, incoming, user);
  materializeRecurringBookings(merged);

  const revision = await saveAppData(env, merged);
  return json({ saved: true, revision });
}

async function handleCreateUpload(request: Request, env: Env, user: SessionUser) {
  if (!env.UPLOADS) throw new Error("UPLOADS binding fehlt (R2)");

  const contentType = String(request.headers.get("Content-Type") || "").split(";", 1)[0].toLowerCase();
  const extension = ALLOWED_UPLOAD_TYPES[contentType];
  if (!extension) throw new Error("Dieser Dateityp wird nicht unterstuetzt");

  const originalName = decodeURIComponent(request.headers.get("X-File-Name") || "document").slice(0, 255);
  const bytes = await request.arrayBuffer();
  if (bytes.byteLength <= 0 || bytes.byteLength > MAX_UPLOAD_SIZE) {
    throw new Error("Die Datei ist leer oder groesser als 20 MB");
  }

  const maxStorageBytes = Number(env.R2_MAX_STORAGE_BYTES || 10 * 1024 * 1024 * 1024);
  const usageRow = await env.DB.prepare("SELECT COALESCE(SUM(size), 0) AS total_size FROM upload_meta").first();
  const currentStorage = Number(usageRow?.total_size || 0);
  if (currentStorage + bytes.byteLength > maxStorageBytes) {
    const maxGb = (maxStorageBytes / (1024 * 1024 * 1024)).toFixed(1);
    throw new Error(`Upload-Limit erreicht (${maxGb} GB). Bitte alte Dateien entfernen.`);
  }

  const uploadId = crypto.randomUUID().replaceAll("-", "");
  const filename = `${uploadId}${extension}`;
  const createdAt = new Date().toISOString();

  await env.UPLOADS.put(filename, bytes, {
    httpMetadata: { contentType },
    customMetadata: {
      originalName,
      ownerUserId: user.id,
      createdAt,
    },
  });

  await env.DB.prepare(`
    INSERT INTO upload_meta (filename, owner_user_id, content_type, original_name, size, created_at)
    VALUES (?1, ?2, ?3, ?4, ?5, ?6)
  `)
    .bind(filename, user.id, contentType, originalName, bytes.byteLength, createdAt)
    .run();

  return json(
    {
      id: uploadId,
      filename,
      name: originalName,
      type: contentType,
      size: bytes.byteLength,
      url: `/api/uploads/${filename}`,
    },
    201
  );
}

async function handleGetUpload(env: Env, user: SessionUser, filename: string) {
  if (!isSafeFilename(filename)) return new Response("Not Found", { status: 404 });
  if (!env.UPLOADS) throw new Error("UPLOADS binding fehlt (R2)");

  const allowed = await canAccessUpload(env, filename, user, true);
  if (!allowed) return json({ error: "Kein Zugriff auf diese Datei" }, 403);

  const object = await env.UPLOADS.get(filename);
  if (!object) return new Response("Not Found", { status: 404 });

  const meta = await env.DB.prepare("SELECT content_type FROM upload_meta WHERE filename = ?1").bind(filename).first();
  const contentType = meta?.content_type || object.httpMetadata?.contentType || "application/octet-stream";

  return new Response(object.body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `inline; filename="${filename}"`,
      "Cache-Control": "private, max-age=3600",
    },
  });
}

async function handleDeleteUpload(env: Env, user: SessionUser, filename: string) {
  if (!isSafeFilename(filename)) return new Response("Not Found", { status: 404 });
  if (!env.UPLOADS) throw new Error("UPLOADS binding fehlt (R2)");

  const allowed = await canAccessUpload(env, filename, user, true);
  if (!allowed) return json({ error: "Kein Zugriff auf diese Datei" }, 403);

  await env.UPLOADS.delete(filename);
  await env.DB.prepare("DELETE FROM upload_meta WHERE filename = ?1").bind(filename).run();
  return json({ deleted: true });
}

async function canAccessUpload(env: Env, filename: string, user: SessionUser, allowPending: boolean) {
  if (user.role === "admin") return true;

  if (allowPending) {
    const owner = await env.DB.prepare("SELECT owner_user_id FROM upload_meta WHERE filename = ?1").bind(filename).first();
    if (owner?.owner_user_id === user.id) return true;
  }

  const visible = filterData(await appData(env), user);
  const url = `/api/uploads/${filename}`;

  const itemUrls = (visible.items || []).flatMap((item) => [
    ...(item.files || []).map((file) => file?.url),
    ...(item.documents || []).flatMap((document) => (document.files || []).map((file) => file?.url)),
  ]);
  const invoiceUrls = (visible.investments || []).flatMap((investment) =>
    (investment.documents || []).flatMap((document) => (document.files || []).map((file) => file?.url))
  );
  const offerUrls = (visible.offers || []).flatMap((offer) => (offer.files || []).map((file) => file?.url));

  return [...itemUrls, ...invoiceUrls, ...offerUrls].includes(url);
}

async function requireAuth(request: Request, env: Env, roles: Set<Role> | null = null): Promise<SessionUser | null> {
  const token = sessionToken(request);
  if (!token) return null;

  const now = new Date().toISOString();
  await env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?1").bind(now).run();

  const row = await env.DB.prepare(`
    SELECT u.id, u.username, u.display_name, u.role, u.project_ids_json, u.active, u.salt, u.password_hash, u.must_change_password
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token = ?1 AND s.expires_at >= ?2
    LIMIT 1
  `)
    .bind(token, now)
    .first();

  const user = rowToUser(row);
  if (!user || !user.active) return null;
  if (roles && !roles.has(user.role)) return null;
  return user;
}

function sessionToken(request: Request) {
  const raw = request.headers.get("Cookie") || "";
  for (const part of raw.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === "kontur_session") return rest.join("=");
  }
  return null;
}

function publicUser(user: SessionUser) {
  return {
    id: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
    projectIds: user.projectIds,
    active: user.active,
    mustChangePassword: user.mustChangePassword,
  };
}

function rowToUser(row: Record<string, unknown> | null): SessionUser | null {
  if (!row) return null;
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    role: row.role,
    projectIds: parseProjectIds(row.project_ids_json),
    active: Boolean(row.active),
    salt: row.salt,
    passwordHash: row.password_hash,
    mustChangePassword: Boolean(row.must_change_password),
  };
}

function parseProjectIds(raw: unknown) {
  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.filter((entry) => typeof entry === "string") : [];
  } catch {
    return [];
  }
}

function sanitizeProjectIds(value: unknown) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((entry) => typeof entry === "string" && entry.trim()).map((entry) => entry.trim()))];
}

async function appData(env: Env): Promise<AppData> {
  return (await readAppState(env)).data;
}

async function readAppState(env: Env): Promise<{ data: AppData; revision: string }> {
  const row = await env.DB.prepare("SELECT data_json, updated_at FROM app_state WHERE id = 1").first();
  if (!row) {
    const empty = {
      projects: [],
      budgets: [],
      investments: [],
      items: [],
      accounts: [],
      bookings: [],
      offers: [],
      todos: [],
    };
    const revision = await saveAppData(env, empty);
    return { data: empty, revision };
  }

  const data = JSON.parse(row.data_json);
  let revision = String(row.updated_at || "");
  const changed = normalizeData(data) || materializeRecurringBookings(data);
  if (changed) {
    revision = await saveAppData(env, data);
  }
  return { data, revision };
}

async function saveAppData(env: Env, data: AppData) {
  const revision = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  await env.DB.prepare(`
    INSERT INTO app_state (id, data_json, updated_at)
    VALUES (1, ?1, ?2)
    ON CONFLICT(id) DO UPDATE SET data_json = excluded.data_json, updated_at = excluded.updated_at
  `)
    .bind(JSON.stringify(data), revision)
    .run();
  return revision;
}

function normalizeData(data: AppData) {
  let changed = false;
  for (const collection of COLLECTIONS) {
    if (!Array.isArray(data[collection])) {
      data[collection] = [];
      changed = true;
    }
  }
  return changed;
}

function allowedProjectIds(user: SessionUser, data: AppData) {
  if (user.role === "admin") {
    return new Set((data.projects || []).map((project) => project.id));
  }
  return new Set(user.projectIds || []);
}

function filterData(data: AppData, user: SessionUser) {
  const allowed = allowedProjectIds(user, data);
  const result = {};

  for (const [key, value] of Object.entries(data)) {
    if (!COLLECTIONS.includes(key)) result[key] = value;
  }

  result.projects = (data.projects || []).filter((entry) => allowed.has(entry.id));

  for (const collection of COLLECTIONS.slice(1)) {
    result[collection] = (data[collection] || []).filter((entry) => allowed.has(entry.projectId));
  }

  return result;
}

function mergeData(existing: AppData, incoming: AppData, user: SessionUser) {
  if (user.role === "admin") return incoming;

  const allowed = allowedProjectIds(user, existing);
  const merged = { ...existing };

  merged.projects = (existing.projects || []).filter((entry) => !allowed.has(entry.id));
  merged.projects.push(...(incoming.projects || []).filter((entry) => allowed.has(entry.id)));

  for (const collection of COLLECTIONS.slice(1)) {
    merged[collection] = (existing[collection] || []).filter((entry) => !allowed.has(entry.projectId));
    merged[collection].push(...(incoming[collection] || []).filter((entry) => allowed.has(entry.projectId)));
  }

  return merged;
}

function validateData(data: unknown): asserts data is AppData {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Der App-Zustand muss ein JSON-Objekt sein");
  }

  for (const key of COLLECTIONS) {
    if (!Array.isArray(data[key])) {
      throw new Error(`'${key}' muss eine Liste sein`);
    }
  }
}

function materializeRecurringBookings(data: AppData) {
  const existingIds = new Set((data.bookings || []).map((booking) => booking?.id));
  const today = new Date().toISOString().slice(0, 10);
  let changed = false;

  for (const account of data.accounts || []) {
    for (const rule of account.recurringRules || []) {
      if (!rule?.active && rule?.active !== undefined) continue;
      if (!rule?.startDate || !rule?.amount) continue;

      const interval = { monthly: 1, quarterly: 3, yearly: 12 }[rule.frequency] || 1;
      let occurrence = rule.startDate;
      let generated = 0;

      while (occurrence <= today && (!rule.endDate || occurrence <= rule.endDate) && generated < 1000) {
        const bookingId = `recurring-${rule.id}-${occurrence}`;
        if (!existingIds.has(bookingId)) {
          data.bookings.push({
            id: bookingId,
            projectId: account.projectId,
            accountId: account.id,
            type: rule.type || "deposit",
            amount: Number(rule.amount),
            date: occurrence,
            description: rule.description || "",
            invoiceId: null,
            recurringRuleId: rule.id,
            createdAt: `${occurrence}T00:00:00.000Z`,
          });
          existingIds.add(bookingId);
          changed = true;
        }
        occurrence = addMonths(occurrence, interval);
        generated += 1;
      }
    }
  }

  return changed;
}

function addMonths(dateValue: string, months: number) {
  const [yearRaw, monthRaw, dayRaw] = String(dateValue).split("-").map(Number);
  const monthIndex = monthRaw - 1 + months;
  const targetYear = yearRaw + Math.floor(monthIndex / 12);
  const targetMonth = ((monthIndex % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const day = Math.min(dayRaw, lastDay);
  const monthOut = String(targetMonth + 1).padStart(2, "0");
  const dayOut = String(day).padStart(2, "0");
  return `${targetYear}-${monthOut}-${dayOut}`;
}

async function readJsonBody(request: Request): Promise<Record<string, unknown>> {
  const payload = await request.json();
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new Error("JSON-Objekt erwartet");
  }
  return payload;
}

function isSafeFilename(filename: string) {
  if (!filename || filename.includes("/") || filename.includes("\\")) return false;
  return /^[a-zA-Z0-9._-]+$/.test(filename);
}

function randomToken(bytesLength: number) {
  const bytes = new Uint8Array(bytesLength);
  crypto.getRandomValues(bytes);
  return toBase64Url(bytes);
}

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function verifyPassword(password: string, user: SessionUser) {
  const hashed = await passwordHashFn(password, user.salt);
  return timingSafeEqual(hashed.digestHex, user.passwordHash);
}

async function passwordHashFn(password: string, saltHex: string | null = null) {
  return passwordHash(password, saltHex);
}

async function passwordHash(password: string, saltHex: string | null = null): Promise<PasswordHashResult> {
  const salt = saltHex ? hexToBytes(saltHex) : randomBytes(16);
  const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt,
      iterations: 300_000,
      hash: "SHA-256",
    },
    keyMaterial,
    256
  );

  return {
    saltHex: bytesToHex(new Uint8Array(salt)),
    digestHex: bytesToHex(new Uint8Array(bits)),
  };
}

function timingSafeEqual(a: string, b: string) {
  const aBytes = new TextEncoder().encode(String(a));
  const bBytes = new TextEncoder().encode(String(b));
  if (aBytes.length !== bBytes.length) return false;
  let out = 0;
  for (let i = 0; i < aBytes.length; i += 1) out |= aBytes[i] ^ bBytes[i];
  return out === 0;
}

function randomBytes(length: number) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

function bytesToHex(bytes: Uint8Array) {
  return [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex: string) {
  const clean = String(hex || "").trim();
  if (clean.length % 2 !== 0) throw new Error("Ungueltiger Salt-Wert");
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    out[i / 2] = Number.parseInt(clean.slice(i, i + 2), 16);
  }
  return out;
}

function json(payload: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}
