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
};

export function useKonturSession(): KonturSession {
  const [currentUser, setCurrentUser] = useState<KonturUser | null>(null);
  const [data, setData] = useState<any | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const meResponse = await fetch("api/auth/me", { cache: "no-store" });
      if (!meResponse.ok) {
        setCurrentUser(null);
        setData(null);
        setUsers([]);
        return;
      }
      const mePayload = await meResponse.json();
      setCurrentUser(mePayload.user);
      const dataResponse = await fetch("api/data", { cache: "no-store" });
      if (dataResponse.ok) {
        const dataPayload = await dataResponse.json();
        setData(dataPayload.data);
      }
      const usersResponse = await fetch("api/user-options", { cache: "no-store" });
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
    const response = await fetch("api/auth/login", {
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

  const logout = async () => {
    await fetch("api/auth/logout", { method: "POST" });
    setCurrentUser(null);
    setData(null);
    setUsers([]);
  };

  return { currentUser, data, users, loading, error, login, logout, refresh };
}
