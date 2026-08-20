import { useEffect, useState } from "react";

export type KonturUser = {
  id: string;
  username: string;
  displayName: string;
  role: "admin" | "editor" | "viewer";
  mustChangePassword?: boolean;
};

export type KonturSession = {
  currentUser: KonturUser | null;
  data: any | null;
  users: any[];
  loading: boolean;
  error: string | null;
  login: (credentials: { username: string; password: string }) => Promise<boolean>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  saveData: (nextData: any) => Promise<boolean>;
  saveUser: (user: any) => Promise<boolean>;
  deleteUser: (userId: string) => Promise<boolean>;
};

export function useKonturSession(): KonturSession {
  const [currentUser, setCurrentUser] = useState<KonturUser | null>(null);
  const [data, setData] = useState<any | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [revision, setRevision] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const meResponse = await fetch("/api/auth/me", { cache: "no-store" });
      if (!meResponse.ok) {
        setCurrentUser(null);
        setData(null);
        setUsers([]);
        return;
      }
      const mePayload = await meResponse.json();
      setCurrentUser(mePayload.user);
      const dataResponse = await fetch("/api/data", { cache: "no-store" });
      if (dataResponse.ok) {
        const dataPayload = await dataResponse.json();
        setData(dataPayload.data);
        setRevision(dataPayload.revision || null);
      }
      const usersResponse = await fetch("/api/user-options", { cache: "no-store" });
      if (usersResponse.ok) {
        const usersPayload = await usersResponse.json();
        setUsers(usersPayload.users || []);
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "UNKNOWN_ERROR");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const login = async (credentials: { username: string; password: string }) => {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) return false;
    const payload = await response.json();
    setCurrentUser(payload.user);
    await refresh();
    return true;
  };

  const saveData = async (nextData: any) => {
    const response = await fetch("/api/data", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        ...(revision ? { "If-Match-Revision": revision } : {}),
      },
      body: JSON.stringify(nextData),
    });
    if (!response.ok) return false;
    const payload = await response.json().catch(() => ({}));
    if (payload?.revision) setRevision(payload.revision);
    setData(nextData);
    return true;
  };

  const saveUser = async (user: any) => {
    const hasId = Boolean(user?.id);
    const response = await fetch(hasId ? `/api/users/${user.id}` : "/api/users", {
      method: hasId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user.username,
        displayName: user.displayName,
        password: user.password || undefined,
        role: user.role,
        projectIds: Array.isArray(user.projectIds) ? user.projectIds : [],
        active: user.active !== false,
      }),
    });
    if (!response.ok) return false;
    await refresh();
    return true;
  };

  const deleteUser = async (userId: string) => {
    const response = await fetch(`/api/users/${userId}`, {
      method: "DELETE",
    });
    if (!response.ok) return false;
    await refresh();
    return true;
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setCurrentUser(null);
    setData(null);
    setUsers([]);
  };

  return { currentUser, data, users, loading, error, login, logout, refresh, saveData, saveUser, deleteUser };
}
