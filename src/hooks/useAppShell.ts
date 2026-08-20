import { useEffect, useMemo, useState } from "react";
import type { Language } from "./useFormatters";

export type AppView = "dashboard" | "projects" | "investments" | "items" | "budgets" | "accounts" | "offers" | "todos" | "users";

function readLanguage(): Language {
  const stored = localStorage.getItem("kontur-language");
  if (stored === "de" || stored === "en") return stored;
  return navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
}

function readTheme() {
  return localStorage.getItem("kontur-theme") || (document.documentElement.dataset.theme === "dark" ? "dark" : "light");
}

function readView(): AppView {
  const next = location.hash.slice(1) as AppView;
  return ["dashboard", "projects", "investments", "items", "budgets", "accounts", "offers", "todos", "users"].includes(next) ? next : "dashboard";
}

export function useAppShell() {
  const [language, setLanguage] = useState<Language>(readLanguage);
  const [theme, setTheme] = useState(readTheme);
  const [view, setView] = useState<AppView>(readView);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const handleHashChange = () => setView(readView());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem("kontur-language", language);
    document.documentElement.lang = language;
    document.title = language === "de" ? "Kontur · Vermögen im Blick" : "Kontur · Assets at a glance";
  }, [language]);

  useEffect(() => {
    localStorage.setItem("kontur-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return useMemo(() => ({ language, setLanguage, theme, setTheme, view, setView, searchTerm, setSearchTerm }), [language, theme, view, searchTerm]);
}
