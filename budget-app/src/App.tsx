import { useEffect, useMemo } from "react";
import { startRuntime } from "./runtime";
import { useAppShell } from "./hooks/useAppShell";
import { useAppointments } from "./hooks/useAppointments";
import { useDates } from "./hooks/useDates";
import { useFormatters } from "./hooks/useFormatters";
import { DashboardSummary } from "./components/DashboardSummary";
import { useKonturSession } from "./hooks/useKonturSession";

export default function App() {
  const { language, setLanguage, theme, setTheme, view, setView, searchTerm, setSearchTerm } = useAppShell();
  const formatters = useFormatters(language);
  const dates = useDates();
  const session = useKonturSession();
  const appointments = useAppointments(session.data?.items || []);

  useEffect(() => {
    void startRuntime();
  }, []);

  const shellLabel = useMemo(() => formatters.t("brand.tagline"), [formatters]);
  const runtimeReady = Boolean(appointments && dates && formatters);

  return (
    <>
      <section className="login-screen" id="login-screen">
        <form className="login-panel" id="login-form">
          <div className="brand-mark">K</div>
          <span className="section-kicker">Kontur</span>
          <h1 data-i18n="auth.loginTitle">Anmelden</h1>
          <p data-i18n="auth.loginText">Melden Sie sich an, um auf Ihre Projekte zuzugreifen.</p>
          <label>
            <span data-i18n="auth.username">Benutzername</span>
            <input name="username" autoComplete="username" required autoFocus />
          </label>
          <label>
            <span data-i18n="auth.password">Passwort</span>
            <input name="password" type="password" autoComplete="current-password" required />
          </label>
          <div className="login-error" id="login-error" aria-live="polite"></div>
          <button className="primary-button" type="submit" data-i18n="auth.login">
            Anmelden
          </button>
        </form>
      </section>
      <div className="app-shell" id="app-shell" hidden>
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
            <button className="text-button" id="export-button"><span>↓</span> <span data-i18n="shell.export">Datensicherung</span></button>
            <button className="text-button" id="logout-button"><span>↪</span> <span data-i18n="auth.logout">Abmelden</span></button>
            <p>{shellLabel}</p>
          </div>
        </aside>

        <main className="main-content">
          <header className="topbar">
            <button className="icon-button mobile-only" id="menu-button" aria-label="Navigation oeffnen" data-i18n-aria="shell.menu">☰</button>
            <div className="topbar-title"><span id="eyebrow">Finanzcockpit</span><h1 id="page-title">Uebersicht</h1></div>
            <div className="topbar-actions">
              <label className="global-search"><span>⌕</span><input id="global-search" type="search" value={searchTerm} onChange={event => setSearchTerm(event.currentTarget.value)} placeholder={formatters.t("shell.search")} aria-label={formatters.t("shell.search")} /></label>
              <button className="primary-button" id="quick-add" aria-label={formatters.t("shell.add")}><span>＋</span><span>{formatters.t("shell.add")}</span></button>
            </div>
          </header>
          <section id="app" className="view" aria-live="polite">
            <DashboardSummary data={session.data} upcomingAppointments={appointments.upcomingAppointments()} />
            <div className="loading" data-i18n="shell.loading">{runtimeReady ? "Daten werden geladen …" : "Daten werden geladen ..."}</div>
          </section>
        </main>
      </div>

      <div className="mobile-backdrop" id="mobile-backdrop"></div>
      <div id="toast-region" className="toast-region" aria-live="polite"></div>

      <dialog id="editor-dialog" className="editor-dialog">
        <form method="dialog" id="editor-form">
          <header><div><span className="section-kicker" id="dialog-kicker">Eintrag</span><h2 id="dialog-title">Neu anlegen</h2></div><button className="icon-button" value="cancel" aria-label="Dialog schliessen" data-i18n-aria="dialog.close">×</button></header>
          <div id="form-fields" className="form-fields"></div>
          <footer><button className="secondary-button" value="cancel" data-i18n="dialog.cancel">Abbrechen</button><button className="primary-button" id="save-button" value="default" data-i18n="dialog.save">Speichern</button></footer>
        </form>
      </dialog>
    </>
  );
}
