import { FormEvent, useEffect, useMemo, useState } from "react";
import { useAppShell } from "./hooks/useAppShell";
import { useAppointments } from "./hooks/useAppointments";
import { useDates } from "./hooks/useDates";
import { useFormatters } from "./hooks/useFormatters";
import { DashboardSummary } from "./components/DashboardSummary";
import { useKonturSession } from "./hooks/useKonturSession";

type Draft = Record<string, any>;

export default function App() {
  const { language, setLanguage, theme, setTheme, view, setView, searchTerm, setSearchTerm } = useAppShell();
  const formatters = useFormatters(language);
  const dates = useDates();
  const session = useKonturSession();
  const appointments = useAppointments(session.data?.items || []);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [editorKind, setEditorKind] = useState<string | null>(null);
  const [editorDraft, setEditorDraft] = useState<Draft>({});
  const [editorError, setEditorError] = useState("");

  useEffect(() => {
    if (view === "users" && session.currentUser?.role !== "admin") setView("dashboard");
  }, [session.currentUser, setView, view]);

  const shellLabel = useMemo(() => formatters.t("brand.tagline"), [formatters]);
  const runtimeReady = Boolean(appointments && dates && formatters && session.data);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError("");
    const success = await session.login({ username, password });
    if (!success) {
      setLoginError(formatters.t("auth.invalid"));
      return;
    }
    setPassword("");
  }

  const projects = session.data?.projects || [];
  const investments = session.data?.investments || [];
  const items = session.data?.items || [];
  const budgets = session.data?.budgets || [];
  const accounts = session.data?.accounts || [];
  const offers = session.data?.offers || [];
  const todos = session.data?.todos || [];

  function collectionForKind(kind: string) {
    return {
      project: "projects",
      investment: "investments",
      item: "items",
      budget: "budgets",
      account: "accounts",
      offer: "offers",
      todo: "todos",
      user: "users",
    }[kind];
  }

  function currentCollection(kind: string) {
    const data = session.data || {};
    return data[collectionForKind(kind)] || [];
  }

  function openEditor(kind: string, item: any = null) {
    setEditorKind(kind);
    setEditorError("");
    setEditorDraft(item ? { ...item } : {});
  }

  function setDraftField(key: string, value: any) {
    setEditorDraft(prev => ({ ...prev, [key]: value }));
  }

  function toNumber(value: any, fallback = 0) {
    const n = Number(value);
    return Number.isFinite(n) ? n : fallback;
  }

  function normalizeDraft(kind: string, draft: Draft) {
    if (kind === "project") {
      return {
        id: draft.id,
        name: draft.name || "",
        type: draft.type || "Haus",
        color: draft.color || "#477a91",
        description: draft.description || "",
      };
    }
    if (kind === "investment") {
      return {
        id: draft.id,
        name: draft.name || "",
        projectId: draft.projectId || projects[0]?.id || "",
        status: draft.status || "planned",
        category: draft.category || "Allgemein",
        priority: toNumber(draft.priority, 1),
        plannedAmount: toNumber(draft.plannedAmount, 0),
        actualAmount: toNumber(draft.actualAmount, 0),
        notes: draft.notes || "",
      };
    }
    if (kind === "item") {
      return {
        id: draft.id,
        name: draft.name || "",
        type: draft.type || "technical",
        projectId: draft.projectId || projects[0]?.id || "",
        investmentId: draft.investmentId || "",
        manufacturer: draft.manufacturer || "",
        model: draft.model || "",
        location: draft.location || "",
        usageValue: toNumber(draft.usageValue, 0),
        usageUnit: draft.usageUnit || "km",
      };
    }
    if (kind === "budget") {
      return {
        id: draft.id,
        name: draft.name || "",
        projectId: draft.projectId || projects[0]?.id || "",
        amount: toNumber(draft.amount, 0),
        note: draft.note || "",
      };
    }
    if (kind === "account") {
      return {
        id: draft.id,
        name: draft.name || "",
        projectId: draft.projectId || projects[0]?.id || "",
        openingBalance: toNumber(draft.openingBalance, 0),
      };
    }
    if (kind === "offer") {
      return {
        id: draft.id,
        title: draft.title || "",
        projectId: draft.projectId || projects[0]?.id || "",
        investmentId: draft.investmentId || "",
        itemId: draft.itemId || "",
        amount: toNumber(draft.amount, 0),
        status: draft.status || "open",
        date: draft.date || "",
        validUntil: draft.validUntil || "",
        notes: draft.notes || "",
      };
    }
    if (kind === "todo") {
      return {
        id: draft.id,
        title: draft.title || "",
        projectId: draft.projectId || projects[0]?.id || "",
        dueDate: draft.dueDate || "",
        priority: toNumber(draft.priority, 2),
        status: draft.status || "open",
        notes: draft.notes || "",
      };
    }
    if (kind === "user") {
      return {
        id: draft.id,
        username: draft.username || "",
        displayName: draft.displayName || "",
        password: draft.password || "",
        role: draft.role || "viewer",
        active: draft.active !== false,
        projectIds: Array.isArray(draft.projectIds) ? draft.projectIds : [],
      };
    }
    return { ...draft };
  }

  async function saveEditor() {
    if (!editorKind || !session.data) return;
    const parsed = normalizeDraft(editorKind, editorDraft);
    if (editorKind === "user") {
      const success = await session.saveUser(parsed);
      if (success) setEditorKind(null);
      else setEditorError("Save failed");
      return;
    }
    const key = collectionForKind(editorKind);
    const nextData = { ...session.data, [key]: [...currentCollection(editorKind)] };
    const collection = nextData[key];
    const existingIndex = collection.findIndex((item: any) => item.id === parsed.id);
    const nextItem = { id: parsed.id || `${editorKind}-${Date.now()}`, ...parsed };
    if (existingIndex >= 0) collection[existingIndex] = nextItem;
    else collection.push(nextItem);
    const success = await session.saveData(nextData);
    if (success) setEditorKind(null);
    else setEditorError("Save failed");
  }

  async function deleteEditorItem() {
    if (!editorKind || !session.data) return;
    const parsed = normalizeDraft(editorKind, editorDraft);
    if (editorKind === "user") {
      const existingUser = session.users.find((entry: any) => entry.id === parsed.id);
      const protectedRole = String(existingUser?.role || parsed.role || "").toLowerCase();
      const protectedUsername = String(existingUser?.username || parsed.username || "").toLowerCase();
      if (!parsed.id) {
        setEditorError("User must exist before deletion.");
        return;
      }
      if (protectedRole === "admin" || protectedUsername === "admin") {
        setEditorError("Admin user cannot be deleted.");
        return;
      }
      const success = await session.deleteUser(parsed.id);
      if (success) setEditorKind(null);
      else setEditorError("Delete failed");
      return;
    }
    const key = collectionForKind(editorKind);
    const nextData = { ...session.data, [key]: currentCollection(editorKind).filter((item: any) => item.id !== parsed.id) };
    const success = await session.saveData(nextData);
    if (success) setEditorKind(null);
  }

  function isDeleteDisabled() {
    if (editorKind !== "user") return false;
    const parsed = normalizeDraft(editorKind, editorDraft);
    const existingUser = session.users.find((entry: any) => entry.id === parsed.id);
    const protectedRole = String(existingUser?.role || parsed.role || "").toLowerCase();
    const protectedUsername = String(existingUser?.username || parsed.username || "").toLowerCase();
    return !parsed.id || protectedRole === "admin" || protectedUsername === "admin";
  }

  function renderEditorFields() {
    if (!editorKind) return null;
    const projectOptions = projects.map((project: any) => <option key={project.id} value={project.id}>{project.name}</option>);
    if (editorKind === "project") {
      return (
        <>
          <div className="field full"><label>Name</label><input value={editorDraft.name || ""} onChange={event => setDraftField("name", event.currentTarget.value)} /></div>
          <div className="field"><label>Typ</label><input value={editorDraft.type || "Haus"} onChange={event => setDraftField("type", event.currentTarget.value)} /></div>
          <div className="field"><label>Farbe</label><input type="color" value={editorDraft.color || "#477a91"} onChange={event => setDraftField("color", event.currentTarget.value)} /></div>
          <div className="field full"><label>Beschreibung</label><textarea rows={4} value={editorDraft.description || ""} onChange={event => setDraftField("description", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "investment") {
      return (
        <>
          <div className="field full"><label>Name</label><input value={editorDraft.name || ""} onChange={event => setDraftField("name", event.currentTarget.value)} /></div>
          <div className="field"><label>Projekt</label><select value={editorDraft.projectId || projects[0]?.id || ""} onChange={event => setDraftField("projectId", event.currentTarget.value)}>{projectOptions}</select></div>
          <div className="field"><label>Status</label><select value={editorDraft.status || "planned"} onChange={event => setDraftField("status", event.currentTarget.value)}><option value="planned">planned</option><option value="ongoing">ongoing</option><option value="completed">completed</option></select></div>
          <div className="field"><label>Plan</label><input type="number" value={editorDraft.plannedAmount || 0} onChange={event => setDraftField("plannedAmount", event.currentTarget.value)} /></div>
          <div className="field"><label>Ist</label><input type="number" value={editorDraft.actualAmount || 0} onChange={event => setDraftField("actualAmount", event.currentTarget.value)} /></div>
          <div className="field full"><label>Notizen</label><textarea rows={4} value={editorDraft.notes || ""} onChange={event => setDraftField("notes", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "item") {
      return (
        <>
          <div className="field full"><label>Name</label><input value={editorDraft.name || ""} onChange={event => setDraftField("name", event.currentTarget.value)} /></div>
          <div className="field"><label>Projekt</label><select value={editorDraft.projectId || projects[0]?.id || ""} onChange={event => setDraftField("projectId", event.currentTarget.value)}>{projectOptions}</select></div>
          <div className="field"><label>Typ</label><input value={editorDraft.type || "technical"} onChange={event => setDraftField("type", event.currentTarget.value)} /></div>
          <div className="field"><label>Hersteller</label><input value={editorDraft.manufacturer || ""} onChange={event => setDraftField("manufacturer", event.currentTarget.value)} /></div>
          <div className="field"><label>Modell</label><input value={editorDraft.model || ""} onChange={event => setDraftField("model", event.currentTarget.value)} /></div>
          <div className="field"><label>Standort</label><input value={editorDraft.location || ""} onChange={event => setDraftField("location", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "budget") {
      return (
        <>
          <div className="field full"><label>Name</label><input value={editorDraft.name || ""} onChange={event => setDraftField("name", event.currentTarget.value)} /></div>
          <div className="field"><label>Projekt</label><select value={editorDraft.projectId || projects[0]?.id || ""} onChange={event => setDraftField("projectId", event.currentTarget.value)}>{projectOptions}</select></div>
          <div className="field"><label>Betrag</label><input type="number" value={editorDraft.amount || 0} onChange={event => setDraftField("amount", event.currentTarget.value)} /></div>
          <div className="field full"><label>Notiz</label><textarea rows={4} value={editorDraft.note || ""} onChange={event => setDraftField("note", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "account") {
      return (
        <>
          <div className="field full"><label>Name</label><input value={editorDraft.name || ""} onChange={event => setDraftField("name", event.currentTarget.value)} /></div>
          <div className="field"><label>Projekt</label><select value={editorDraft.projectId || projects[0]?.id || ""} onChange={event => setDraftField("projectId", event.currentTarget.value)}>{projectOptions}</select></div>
          <div className="field"><label>Anfangsbestand</label><input type="number" value={editorDraft.openingBalance || 0} onChange={event => setDraftField("openingBalance", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "offer") {
      return (
        <>
          <div className="field full"><label>Titel</label><input value={editorDraft.title || ""} onChange={event => setDraftField("title", event.currentTarget.value)} /></div>
          <div className="field"><label>Projekt</label><select value={editorDraft.projectId || projects[0]?.id || ""} onChange={event => setDraftField("projectId", event.currentTarget.value)}>{projectOptions}</select></div>
          <div className="field"><label>Betrag</label><input type="number" value={editorDraft.amount || 0} onChange={event => setDraftField("amount", event.currentTarget.value)} /></div>
          <div className="field"><label>Status</label><select value={editorDraft.status || "open"} onChange={event => setDraftField("status", event.currentTarget.value)}><option value="open">open</option><option value="accepted">accepted</option><option value="rejected">rejected</option></select></div>
          <div className="field full"><label>Notizen</label><textarea rows={4} value={editorDraft.notes || ""} onChange={event => setDraftField("notes", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "todo") {
      return (
        <>
          <div className="field full"><label>Titel</label><input value={editorDraft.title || ""} onChange={event => setDraftField("title", event.currentTarget.value)} /></div>
          <div className="field"><label>Projekt</label><select value={editorDraft.projectId || projects[0]?.id || ""} onChange={event => setDraftField("projectId", event.currentTarget.value)}>{projectOptions}</select></div>
          <div className="field"><label>Fällig</label><input type="date" value={editorDraft.dueDate || ""} onChange={event => setDraftField("dueDate", event.currentTarget.value)} /></div>
          <div className="field"><label>Priorität</label><input type="number" min={1} max={3} value={editorDraft.priority || 2} onChange={event => setDraftField("priority", event.currentTarget.value)} /></div>
          <div className="field full"><label>Notizen</label><textarea rows={4} value={editorDraft.notes || ""} onChange={event => setDraftField("notes", event.currentTarget.value)} /></div>
        </>
      );
    }
    if (editorKind === "user") {
      const projectIds = Array.isArray(editorDraft.projectIds) ? editorDraft.projectIds : [];
      return (
        <>
          <div className="field full"><label>Benutzername</label><input value={editorDraft.username || ""} onChange={event => setDraftField("username", event.currentTarget.value)} /></div>
          <div className="field full"><label>Anzeigename</label><input value={editorDraft.displayName || ""} onChange={event => setDraftField("displayName", event.currentTarget.value)} /></div>
          <div className="field"><label>Rolle</label><select value={editorDraft.role || "viewer"} onChange={event => setDraftField("role", event.currentTarget.value)}><option value="admin">admin</option><option value="editor">editor</option><option value="viewer">viewer</option></select></div>
          <div className="field"><label>Passwort</label><input type="password" value={editorDraft.password || ""} onChange={event => setDraftField("password", event.currentTarget.value)} /></div>
          <div className="field full"><label>Projekt-IDs (kommagetrennt)</label><input value={projectIds.join(",")} onChange={event => setDraftField("projectIds", event.currentTarget.value.split(",").map(value => value.trim()).filter(Boolean))} /></div>
          <div className="field full"><label><input type="checkbox" checked={editorDraft.active !== false} onChange={event => setDraftField("active", event.currentTarget.checked)} /> Aktiv</label></div>
        </>
      );
    }
    return null;
  }

  function quickAddKind() {
    return view === "projects" ? "project" : view === "investments" ? "investment" : view === "items" ? "item" : view === "budgets" ? "budget" : view === "accounts" ? "account" : view === "offers" ? "offer" : view === "todos" ? "todo" : "project";
  }

  function exportData() {
    if (!session.data) return;
    const blob = new Blob([JSON.stringify(session.data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `kontur-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  function renderView() {
    if (session.loading) return <div className="loading">{formatters.t("shell.loading")}</div>;
    if (!session.currentUser) {
      return (
        <section className="login-screen" id="login-screen">
          <form className="login-panel" id="login-form" onSubmit={handleLogin}>
            <div className="brand-mark">K</div>
            <span className="section-kicker">Kontur</span>
            <h1>{formatters.t("auth.loginTitle")}</h1>
            <p>{formatters.t("auth.loginText")}</p>
            <label>
              <span>{formatters.t("auth.username")}</span>
              <input name="username" autoComplete="username" required autoFocus value={username} onChange={event => setUsername(event.currentTarget.value)} />
            </label>
            <label>
              <span>{formatters.t("auth.password")}</span>
              <input name="password" type="password" autoComplete="current-password" required value={password} onChange={event => setPassword(event.currentTarget.value)} />
            </label>
            <div className="login-error" aria-live="polite">{loginError}</div>
            <button className="primary-button" type="submit">{formatters.t("auth.login")}</button>
          </form>
        </section>
      );
    }

    switch (view) {
      case "projects":
        return <div className="section-head"><div><span className="section-kicker">Portfolio</span><h2>{projects.length} projects</h2></div><button className="primary-button" onClick={() => openEditor("project", { type: "House" })}>＋ {formatters.t("common.add")}</button><div className="project-grid">{projects.slice(0, 6).map((project: any) => <article key={project.id} className="project-card"><div className="project-color" style={{ ["--project-color" as string]: project.color || "#477a91" }} /><div className="project-body"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description || "No description yet"}</p><button className="text-button" onClick={() => openEditor("project", project)}>{formatters.t("common.edit")}</button></div></article>)}</div></div>;
      case "investments":
        return <div className="section-head"><div><span className="section-kicker">{formatters.t("title.investments.eyebrow")}</span><h2>{investments.length} investments</h2></div><button className="primary-button" onClick={() => openEditor("investment", { status: "planned" })}>＋ {formatters.t("common.add")}</button><div className="table-wrap"><table className="data-table"><thead><tr><th>{formatters.t("investments.position")}</th><th>{formatters.t("field.status")}</th><th>{formatters.t("investments.plan")}</th><th>{formatters.t("investments.actual")}</th></tr></thead><tbody>{investments.map((item: any) => <tr key={item.id}><td>{item.name}<button className="text-button compact-button" onClick={() => openEditor("investment", item)}>{formatters.t("common.edit")}</button></td><td>{item.status}</td><td>{formatters.money(item.plannedAmount || 0)}</td><td>{formatters.money(item.actualAmount || 0)}</td></tr>)}</tbody></table></div></div>;
      case "items":
        return <div><button className="primary-button" onClick={() => openEditor("item", { type: "technical" })}>＋ {formatters.t("common.add")}</button><div className="item-grid">{items.map((item: any) => <article key={item.id} className="item-card"><h3>{item.name}</h3><p>{item.manufacturer || formatters.t("items.unknown")}</p><small>{item.projectId || formatters.t("project.none")}</small><button className="text-button compact-button" onClick={() => openEditor("item", item)}>{formatters.t("common.edit")}</button></article>)}</div></div>;
      case "budgets":
        return <div><button className="primary-button" onClick={() => openEditor("budget", {})}>＋ {formatters.t("common.add")}</button><div className="table-wrap"><table className="data-table"><thead><tr><th>{formatters.t("budgets.source")}</th><th>{formatters.t("dashboard.budget")}</th></tr></thead><tbody>{budgets.map((budget: any) => <tr key={budget.id}><td>{budget.name}<button className="text-button compact-button" onClick={() => openEditor("budget", budget)}>{formatters.t("common.edit")}</button></td><td>{formatters.preciseMoney(budget.amount || 0)}</td></tr>)}</tbody></table></div></div>;
      case "accounts":
        return <div><button className="primary-button" onClick={() => openEditor("account", {})}>＋ {formatters.t("common.add")}</button><div className="account-grid">{accounts.map((account: any) => <article key={account.id} className="account-card"><h3>{account.name}</h3><strong>{formatters.preciseMoney(Number(account.openingBalance || 0))}</strong><button className="text-button compact-button" onClick={() => openEditor("account", account)}>{formatters.t("common.edit")}</button></article>)}</div></div>;
      case "offers":
        return <div><button className="primary-button" onClick={() => openEditor("offer", {})}>＋ {formatters.t("common.add")}</button><div className="table-wrap"><table className="data-table"><thead><tr><th>{formatters.t("offers.new")}</th><th>{formatters.t("field.project")}</th><th>{formatters.t("documents.amount")}</th></tr></thead><tbody>{offers.map((offer: any) => <tr key={offer.id}><td>{offer.title}<button className="text-button compact-button" onClick={() => openEditor("offer", offer)}>{formatters.t("common.edit")}</button></td><td>{offer.projectId || "-"}</td><td>{formatters.preciseMoney(offer.amount || 0)}</td></tr>)}</tbody></table></div></div>;
      case "todos":
        return <div><button className="primary-button" onClick={() => openEditor("todo", { priority: 2 })}>＋ {formatters.t("common.add")}</button><div className="table-wrap"><table className="data-table"><thead><tr><th>{formatters.t("todos.new")}</th><th>{formatters.t("todos.due")}</th><th>{formatters.t("field.priority")}</th></tr></thead><tbody>{todos.map((todo: any) => <tr key={todo.id}><td>{todo.title}<button className="text-button compact-button" onClick={() => openEditor("todo", todo)}>{formatters.t("common.edit")}</button></td><td>{todo.dueDate || "-"}</td><td>{todo.priority || 2}</td></tr>)}</tbody></table></div></div>;
      case "users":
        return <div className="table-wrap"><table className="data-table user-table"><thead><tr><th>{formatters.t("auth.username")}</th><th>{formatters.t("users.role")}</th><th>{formatters.t("field.status")}</th></tr></thead><tbody>{session.users.map((user: any) => <tr key={user.id}><td>{user.username}<button className="text-button compact-button" onClick={() => openEditor("user", user)}>{formatters.t("common.edit")}</button></td><td>{user.role}</td><td>{user.active ? formatters.t("users.active") : formatters.t("users.inactive")}</td></tr>)}</tbody></table></div>;
      default:
        return (
          <>
            <DashboardSummary data={session.data} upcomingAppointments={appointments.upcomingAppointments()} />
            <div className="loading">{runtimeReady ? formatters.t("shell.loading") : formatters.t("shell.loading")}</div>
          </>
        );
    }
  }

  return (
    <>
      <div className="app-shell" id="app-shell" hidden={!session.currentUser || session.loading}>
        <aside className="sidebar">
          <a className="brand" href="#dashboard" aria-label="Kontur Startseite" data-i18n-aria="shell.home">
            <span className="brand-mark">K</span>
            <span>
              <strong>Kontur</strong>
              <small data-i18n="brand.tagline">Budget &amp; Besitz</small>
            </span>
          </a>
          <nav className="main-nav" aria-label={formatters.t("shell.mainNav")}>
            <a href="#dashboard" data-view="dashboard" aria-current={view === "dashboard" ? "page" : undefined}><span className="nav-icon">⌂</span><span>{formatters.t("nav.dashboard")}</span></a>
            <a href="#projects" data-view="projects" aria-current={view === "projects" ? "page" : undefined}><span className="nav-icon">◇</span><span>{formatters.t("nav.projects")}</span></a>
            <a href="#investments" data-view="investments" aria-current={view === "investments" ? "page" : undefined}><span className="nav-icon">↗</span><span>{formatters.t("nav.investments")}</span></a>
            <a href="#items" data-view="items" aria-current={view === "items" ? "page" : undefined}><span className="nav-icon">▣</span><span>{formatters.t("nav.items")}</span></a>
            <a href="#budgets" data-view="budgets" aria-current={view === "budgets" ? "page" : undefined}><span className="nav-icon">≡</span><span>{formatters.t("nav.budgets")}</span></a>
            <a href="#accounts" data-view="accounts" aria-current={view === "accounts" ? "page" : undefined}><span className="nav-icon">▤</span><span>{formatters.t("nav.accounts")}</span></a>
            <a href="#offers" data-view="offers" aria-current={view === "offers" ? "page" : undefined}><span className="nav-icon">⌁</span><span>{formatters.t("nav.offers")}</span></a>
            <a href="#todos" data-view="todos" aria-current={view === "todos" ? "page" : undefined}><span className="nav-icon">✓</span><span>{formatters.t("nav.todos")}</span></a>
            <a href="#users" data-view="users" data-admin-only aria-current={view === "users" ? "page" : undefined}><span className="nav-icon">♙</span><span>{formatters.t("nav.users")}</span></a>
          </nav>
          <div className="sidebar-foot">
            <div className="current-user"><strong id="current-user-name"></strong><small id="current-user-role"></small></div>
            <div className="language-switch" role="group" aria-label={formatters.t("shell.language")}><button type="button" onClick={() => setLanguage("de")} aria-pressed={language === "de"}>DE</button><button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>EN</button></div>
            <button className="text-button theme-toggle" id="theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={formatters.t(theme === "dark" ? "theme.activateLight" : "theme.activateDark")}><span id="theme-icon">{theme === "dark" ? "☀" : "☾"}</span> <span id="theme-label">{formatters.t(theme === "dark" ? "theme.light" : "theme.dark")}</span></button>
            <button className="text-button" id="export-button" type="button" onClick={exportData}><span>↓</span> <span data-i18n="shell.export">Datensicherung</span></button>
            <button className="text-button" id="logout-button" type="button" onClick={session.logout}><span>↪</span> <span data-i18n="auth.logout">Abmelden</span></button>
            <p>{shellLabel}</p>
          </div>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <button className="icon-button mobile-only" id="menu-button" aria-label="Navigation oeffnen" data-i18n-aria="shell.menu">☰</button>
            <div className="topbar-title"><span id="eyebrow">{view === "dashboard" ? "Finanzcockpit" : view}</span><h1 id="page-title">{view === "dashboard" ? "Übersicht" : view}</h1></div>
            <div className="topbar-actions">
              <label className="global-search"><span>⌕</span><input id="global-search" type="search" value={searchTerm} onChange={event => setSearchTerm(event.currentTarget.value)} placeholder={formatters.t("shell.search")} aria-label={formatters.t("shell.search")} /></label>
              <button className="primary-button" id="quick-add" type="button" onClick={() => openEditor(quickAddKind(), {})} aria-label={formatters.t("shell.add")}><span>＋</span><span>{formatters.t("shell.add")}</span></button>
            </div>
          </header>
          <section id="app" className="view" aria-live="polite">{renderView()}</section>
        </main>
      </div>

      {!session.currentUser && !session.loading ? renderView() : null}

      <div className="mobile-backdrop" id="mobile-backdrop"></div>
      <div id="toast-region" className="toast-region" aria-live="polite"></div>

      <dialog id="editor-dialog" className="editor-dialog" open={Boolean(editorKind)}>
        <form method="dialog" id="editor-form">
          <header><div><span className="section-kicker" id="dialog-kicker">Eintrag</span><h2 id="dialog-title">{editorKind ? `${editorKind} bearbeiten` : "Neu anlegen"}</h2></div><button className="icon-button" type="button" onClick={() => setEditorKind(null)} value="cancel" aria-label="Dialog schliessen" data-i18n-aria="dialog.close">×</button></header>
          <div id="form-fields" className="form-fields">
            {editorKind ? (
              <>
                {renderEditorFields()}
                {editorError ? <div className="login-error">{editorError}</div> : null}
              </>
            ) : null}
          </div>
          <footer><button className="secondary-button" type="button" onClick={() => setEditorKind(null)} data-i18n="dialog.cancel">Abbrechen</button><button className="secondary-button" type="button" onClick={deleteEditorItem} data-i18n="dialog.delete" disabled={isDeleteDisabled()}>Eintrag löschen</button><button className="primary-button" id="save-button" type="button" onClick={saveEditor} data-i18n="dialog.save">Speichern</button></footer>
        </form>
      </dialog>
    </>
  );
}
