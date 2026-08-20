// @ts-nocheck

const STORAGE_KEY = "kontur-data-v1";
const SYNC_QUEUE_KEY = "kontur-sync-queue-v1";
const THEME_KEY = "kontur-theme";
const LANGUAGE_KEY = "kontur-language";
const TRANSLATIONS = {
  de: {
    "brand.tagline": "Budget & Besitz", "nav.dashboard": "Übersicht", "nav.projects": "Projekte & Assets", "nav.investments": "Investitionen", "nav.items": "Gegenstände", "nav.budgets": "Budgets", "nav.accounts": "Konten", "nav.offers": "Angebote", "nav.todos": "ToDos", "nav.users": "Benutzer",
    "auth.loginTitle": "Anmelden", "auth.loginText": "Melden Sie sich an, um auf Ihre Projekte zuzugreifen.", "auth.username": "Benutzername", "auth.password": "Passwort", "auth.newPassword": "Neues Passwort", "auth.confirmPassword": "Passwort bestätigen", "auth.passwordMismatch": "Die Passwörter stimmen nicht überein", "auth.login": "Anmelden", "auth.logout": "Abmelden", "auth.invalid": "Benutzername oder Passwort ist falsch", "auth.connection": "Der Server ist nicht erreichbar", "auth.changePassword": "Bitte ändern Sie das Einmalpasswort in der Benutzerverwaltung.", "role.admin": "Administrator", "role.editor": "Bearbeiter", "role.viewer": "Leser",
    "shell.export": "Datensicherung", "shell.storage": "Projektdatei + Offlinekopie", "shell.search": "Suchen", "shell.add": "Neu anlegen", "shell.loading": "Daten werden geladen …", "shell.menu": "Navigation öffnen", "shell.home": "Kontur Startseite", "shell.mainNav": "Hauptnavigation", "shell.language": "Sprache",
    "theme.dark": "Dunkelmodus", "theme.light": "Hellmodus", "theme.activateDark": "Dunkelmodus aktivieren", "theme.activateLight": "Hellmodus aktivieren",
    "dialog.cancel": "Abbrechen", "dialog.save": "Speichern", "dialog.close": "Dialog schließen", "dialog.edit": "Eintrag bearbeiten", "dialog.new": "Neuer Eintrag", "dialog.delete": "Eintrag löschen",
    "title.dashboard.eyebrow": "Finanzcockpit", "title.dashboard": "Übersicht", "title.projects.eyebrow": "Portfolio", "title.projects": "Projekte & Assets", "title.investments.eyebrow": "Kostenverlauf", "title.investments": "Investitionen", "title.items.eyebrow": "Inventar & Technik", "title.items": "Gegenstände", "title.budgets.eyebrow": "Finanzierung", "title.budgets": "Budgets", "title.accounts.eyebrow": "Liquidität", "title.accounts": "Konten & Buchungen", "title.offers.eyebrow": "Beschaffung", "title.offers": "Angebote", "title.todos.eyebrow": "Aufgaben", "title.todos": "ToDos", "title.users.eyebrow": "Zugriff & Rollen", "title.users": "Benutzerverwaltung",
    "status.completed": "Abgeschlossen", "status.ongoing": "Laufend", "status.planned": "Geplant", "common.all": "Alle", "common.paid": "Bezahlt", "common.open": "Offen", "common.edit": "Bearbeiten", "common.add": "Hinzufügen",
    "dashboard.spent": "Bereits investiert", "dashboard.spentNote": "Tatsächlich bezahlte Kosten", "dashboard.open": "Noch offen", "dashboard.openNote": "Aktuelle Projekte und Assets", "dashboard.budget": "Verfügbares Budget", "dashboard.budgetNote": "Summe aller Budgetquellen", "dashboard.planned": "Geplant", "dashboard.future": "{count} künftige Positionen", "dashboard.overview": "Gesamtbild", "dashboard.distribution": "Investitionsverteilung", "dashboard.includingPlan": "inkl. Planung", "dashboard.total": "Gesamtvolumen", "dashboard.later": "Später geplant", "dashboard.next": "Nächste Schritte", "dashboard.priorities": "Höchste Prioritäten", "dashboard.noPlans": "Keine Planungen vorhanden", "dashboard.maintenance": "Wartung & Termine", "dashboard.manageItems": "Gegenstände verwalten",
    "projects.add": "Projekt oder Asset", "projects.none": "Noch keine Beschreibung", "projects.meta": "{count} Positionen · {amount} geplant", "projects.kicker": "Alles an einem Ort", "projects.count": "{count} Projekte und Assets", "projects.description": "Haus, Auto, Einrichtung oder ein frei definiertes Vorhaben.", "projects.new": "Neues Projekt oder Asset",
    "investments.filterProject": "Projekt filtern", "investments.allProjects": "Alle Projekte", "investments.position": "Position", "investments.progress": "Fortschritt", "investments.plan": "Plan", "investments.actual": "Ist", "investments.empty": "Keine passenden Investitionen gefunden", "investments.document": "Beleg", "investments.documents": "Belege", "investments.affordable": "Finanzierbar ab {date}", "investments.unfunded": "Im Prognosezeitraum nicht finanzierbar",
    "budgets.kicker": "Finanzierungsquellen", "budgets.available": "Verfügbare Budgets", "budgets.source": "Quelle", "budgets.empty": "Noch kein Budget angelegt", "budgets.free": "Frei nach offenen Kosten", "budgets.note": "Budgets sind verfügbare Mittel. Bereits bezahlte Beträge werden deshalb nicht erneut abgezogen.", "budgets.deposits": "Laufende Einzahlungen", "budgets.addDeposit": "Einzahlung planen", "budgets.nextYear": "Nächste 12 Monate", "budgets.projected": "+ {amount} geplant", "budgets.depositAmount": "Betrag je Einzahlung", "budgets.startDate": "Beginn", "budgets.endDate": "Ende (optional)", "budgets.frequency": "Rhythmus", "budgets.monthly": "Monatlich", "budgets.quarterly": "Vierteljährlich", "budgets.yearly": "Jährlich", "budgets.removeDeposit": "Einzahlungsplan entfernen",
    "editor.project": "Projekt oder Asset", "editor.budget": "Budget", "editor.investment": "Investition", "field.name": "Name", "field.type": "Typ", "field.color": "Farbe", "field.description": "Beschreibung", "field.budgetSource": "Budgetquelle", "field.project": "Projekt / Asset", "field.availableAmount": "Verfügbarer Betrag", "field.note": "Notiz", "field.designation": "Bezeichnung", "field.status": "Status", "field.category": "Kategorie", "field.priority": "Priorität", "field.plannedAmount": "Geplanter Betrag", "field.actualAmount": "Tatsächliche Kosten", "field.notes": "Notizen",
    "type.house": "Haus", "type.car": "Auto", "type.property": "Immobilie", "type.interior": "Einrichtung", "type.project": "Freies Projekt", "category.general": "Allgemein", "category.house": "Haus", "category.garden": "Garten", "category.interior": "Inneneinrichtung", "category.misc": "Sonstiges", "project.none": "Ohne Projekt",
    "documents.kicker": "Finanzbelege", "documents.title": "Rechnungen & Zahlungen", "documents.total": "{amount} bezahlt", "documents.add": "Beleg hinzufügen", "documents.invoice": "Rechnung", "documents.payment": "Zahlung", "documents.type": "Belegtyp", "documents.date": "Datum", "documents.reference": "Referenz", "documents.referencePlaceholder": "Rechnungsnummer / Referenz", "documents.amount": "Betrag", "documents.paymentMethod": "Zahlungsart", "documents.cash": "Bar", "documents.bank": "Unbar", "documents.note": "Belegnotiz", "documents.remove": "Beleg entfernen", "documents.attachment": "Rechnungsdatei",
    "items.kicker": "Eigenständig verwaltet", "items.count": "{count} Gegenstände", "items.description": "Technik, Geräte und Ausstattung mit Projekt- und Investitionsbezug.", "items.new": "Neuer Gegenstand", "items.empty": "Noch keine Gegenstände angelegt", "items.noInvestment": "Keine Investition verknüpft", "items.unknown": "Ohne Herstellerangabe", "items.serial": "Seriennummer", "items.location": "Standort", "items.warranty": "Garantie bis", "items.linkedOne": "1 Gegenstand", "items.linkedMany": "{count} Gegenstände", "items.filteredBy": "Verknüpft mit {name}", "items.clearFilter": "Filter aufheben", "items.owners": "Eigentümer/Nutzer", "items.usageValue": "Nutzungsstand", "items.usageUnit": "Nutzungseinheit", "items.totalCost": "Lebensdauerkosten", "items.costPerMonth": "Kosten/Monat", "items.costPerUnit": "Kosten/{unit}", "editor.item": "Gegenstand", "field.investment": "Investition", "field.manufacturer": "Hersteller", "field.model": "Modell", "field.serialNumber": "Seriennummer", "field.purchaseDate": "Kaufdatum", "field.warrantyUntil": "Garantie bis", "field.location": "Standort",
    "itemType.technical": "Haustechnik", "itemType.appliance": "Gerät", "itemType.vehicle": "Fahrzeug", "itemType.furniture": "Möbel", "itemType.other": "Sonstiges",
    "appointments.kicker": "Wartung & Termine", "appointments.title": "Termine", "appointments.upcoming": "Nächste Termine", "appointments.none": "Keine anstehenden Termine", "appointments.add": "Termin hinzufügen", "appointments.name": "Bezeichnung", "appointments.date": "Nächster Termin", "appointments.recurrence": "Wiederholung", "appointments.once": "Einmalig", "appointments.monthly": "Monatlich", "appointments.quarterly": "Vierteljährlich", "appointments.halfYearly": "Halbjährlich", "appointments.yearly": "Jährlich", "appointments.complete": "Als erledigt markieren", "appointments.overdue": "Überfällig", "appointments.dueSoon": "Demnächst", "appointments.scheduled": "Geplant", "appointments.remove": "Termin entfernen",
    "files.kicker": "Dokumente", "files.title": "Dateien & Anleitungen", "files.add": "Datei hochladen", "files.open": "Datei öffnen", "files.remove": "Datei entfernen", "files.empty": "Noch keine Datei hinterlegt", "files.uploading": "Datei wird hochgeladen …", "files.tooLarge": "Die Datei darf maximal 20 MB groß sein", "files.unsupported": "Unterstützt werden PDF, Bilder, Text- und Word-Dateien", "files.uploadFailed": "Datei konnte nicht hochgeladen werden", "files.countOne": "1 Datei", "files.countMany": "{count} Dateien",
    "users.kicker": "Kontozugriff", "users.count": "{count} Benutzer", "users.description": "Rollen und sichtbare Projekte zentral verwalten.", "users.new": "Neuer Benutzer", "users.displayName": "Anzeigename", "users.role": "Rolle", "users.projects": "Sichtbare Projekte & Assets", "users.allProjects": "Alle Projekte (Administrator)", "users.active": "Aktiv", "users.inactive": "Deaktiviert", "users.passwordHint": "Leer lassen, um das Passwort beizubehalten", "users.saved": "Benutzer gespeichert", "users.error": "Benutzer konnte nicht gespeichert werden",
    "accounts.kicker": "Kontenübersicht", "accounts.count": "{count} Konten", "accounts.new": "Neues Konto", "accounts.balance": "Kontostand", "accounts.opening": "Anfangsbestand", "accounts.owners": "Kontoinhaber", "accounts.shared": "Geteilt", "accounts.rules": "Automatische Buchungen", "accounts.addRule": "Buchungsregel hinzufügen", "accounts.booking": "Buchung", "accounts.bookings": "Buchungen", "accounts.addBooking": "Buchung erfassen", "accounts.deposit": "Einzahlung", "accounts.withdrawal": "Auszahlung", "accounts.description": "Buchungstext", "accounts.invoice": "Verknüpfte Rechnung", "accounts.noInvoice": "Keine Rechnung", "accounts.empty": "Noch keine Konten vorhanden", "accounts.hasBookings": "Das Konto enthält Buchungen und kann nicht gelöscht werden",
    "offers.kicker": "Angebotsverwaltung", "offers.count": "{count} Angebote", "offers.new": "Neues Angebot", "offers.vendor": "Anbieter", "offers.validUntil": "Gültig bis", "offers.status": "Angebotsstatus", "offers.open": "Offen", "offers.accepted": "Angenommen", "offers.rejected": "Abgelehnt", "offers.invoices": "Verknüpfte Rechnungen", "offers.empty": "Noch keine Angebote vorhanden",
    "todos.kicker": "Aufgabenübersicht", "todos.count": "{count} ToDos", "todos.new": "Neues ToDo", "todos.assignees": "Verantwortliche", "todos.source": "Verknüpfung", "todos.due": "Fällig am", "todos.open": "Offen", "todos.done": "Erledigt", "todos.create": "ToDo erstellen", "todos.empty": "Keine offenen ToDos", "todos.priorityHigh": "Hoch", "todos.priorityMedium": "Mittel", "todos.priorityLow": "Niedrig",
    "toast.saved": "Änderungen gespeichert", "toast.offline": "{message} · Dateispeicher offline", "toast.updated": "Eintrag aktualisiert", "toast.created": "Eintrag angelegt", "toast.deleted": "Eintrag gelöscht", "toast.appointmentCompleted": "Termin als erledigt markiert", "toast.backup": "Datensicherung erstellt", "error.projectHasInvestments": "Projekt enthält Investitionen oder Gegenstände und kann nicht gelöscht werden", "error.load": "Die App konnte nicht geladen werden: {message}", "confirm.delete": "Diesen Eintrag wirklich löschen?"
  },
  en: {
    "brand.tagline": "Budget & Assets", "nav.dashboard": "Dashboard", "nav.projects": "Projects & Assets", "nav.investments": "Investments", "nav.items": "Items", "nav.budgets": "Budgets", "nav.accounts": "Accounts", "nav.offers": "Offers", "nav.todos": "ToDos", "nav.users": "Users",
    "auth.loginTitle": "Sign in", "auth.loginText": "Sign in to access your projects.", "auth.username": "Username", "auth.password": "Password", "auth.newPassword": "New password", "auth.confirmPassword": "Confirm password", "auth.passwordMismatch": "The passwords do not match", "auth.login": "Sign in", "auth.logout": "Sign out", "auth.invalid": "Username or password is incorrect", "auth.connection": "The server cannot be reached", "auth.changePassword": "Please change the one-time password in user management.", "role.admin": "Administrator", "role.editor": "Editor", "role.viewer": "Viewer",
    "shell.export": "Data backup", "shell.storage": "Project file + offline copy", "shell.search": "Search", "shell.add": "Add new", "shell.loading": "Loading data …", "shell.menu": "Open navigation", "shell.home": "Kontur home", "shell.mainNav": "Main navigation", "shell.language": "Language",
    "theme.dark": "Dark mode", "theme.light": "Light mode", "theme.activateDark": "Enable dark mode", "theme.activateLight": "Enable light mode",
    "dialog.cancel": "Cancel", "dialog.save": "Save", "dialog.close": "Close dialog", "dialog.edit": "Edit entry", "dialog.new": "New entry", "dialog.delete": "Delete entry",
    "title.dashboard.eyebrow": "Financial cockpit", "title.dashboard": "Dashboard", "title.projects.eyebrow": "Portfolio", "title.projects": "Projects & Assets", "title.investments.eyebrow": "Cost tracking", "title.investments": "Investments", "title.items.eyebrow": "Inventory & systems", "title.items": "Items", "title.budgets.eyebrow": "Funding", "title.budgets": "Budgets", "title.accounts.eyebrow": "Liquidity", "title.accounts": "Accounts & bookings", "title.offers.eyebrow": "Procurement", "title.offers": "Offers", "title.todos.eyebrow": "Tasks", "title.todos": "ToDos", "title.users.eyebrow": "Access & roles", "title.users": "User management",
    "status.completed": "Completed", "status.ongoing": "Ongoing", "status.planned": "Planned", "common.all": "All", "common.paid": "Paid", "common.open": "Open", "common.edit": "Edit", "common.add": "Add",
    "dashboard.spent": "Already invested", "dashboard.spentNote": "Costs actually paid", "dashboard.open": "Still open", "dashboard.openNote": "Current projects and assets", "dashboard.budget": "Available budget", "dashboard.budgetNote": "Total of all budget sources", "dashboard.planned": "Planned", "dashboard.future": "{count} future items", "dashboard.overview": "Overview", "dashboard.distribution": "Investment allocation", "dashboard.includingPlan": "incl. planning", "dashboard.total": "Total volume", "dashboard.later": "Planned later", "dashboard.next": "Next steps", "dashboard.priorities": "Highest priorities", "dashboard.noPlans": "No planned items", "dashboard.maintenance": "Maintenance & appointments", "dashboard.manageItems": "Manage items",
    "projects.add": "Project or asset", "projects.none": "No description yet", "projects.meta": "{count} items · {amount} planned", "projects.kicker": "Everything in one place", "projects.count": "{count} projects and assets", "projects.description": "House, car, interior or any custom project.", "projects.new": "New project or asset",
    "investments.filterProject": "Filter by project", "investments.allProjects": "All projects", "investments.position": "Item", "investments.progress": "Progress", "investments.plan": "Plan", "investments.actual": "Actual", "investments.empty": "No matching investments found", "investments.document": "document", "investments.documents": "documents", "investments.affordable": "Affordable from {date}", "investments.unfunded": "Not affordable within forecast period",
    "budgets.kicker": "Funding sources", "budgets.available": "Available budgets", "budgets.source": "Source", "budgets.empty": "No budget added yet", "budgets.free": "Free after open costs", "budgets.note": "Budgets are available funds. Amounts already paid are therefore not deducted again.", "budgets.deposits": "Recurring deposits", "budgets.addDeposit": "Plan deposit", "budgets.nextYear": "Next 12 months", "budgets.projected": "+ {amount} planned", "budgets.depositAmount": "Amount per deposit", "budgets.startDate": "Start", "budgets.endDate": "End (optional)", "budgets.frequency": "Frequency", "budgets.monthly": "Monthly", "budgets.quarterly": "Quarterly", "budgets.yearly": "Yearly", "budgets.removeDeposit": "Remove deposit plan",
    "editor.project": "Project or asset", "editor.budget": "Budget", "editor.investment": "Investment", "field.name": "Name", "field.type": "Type", "field.color": "Color", "field.description": "Description", "field.budgetSource": "Budget source", "field.project": "Project / Asset", "field.availableAmount": "Available amount", "field.note": "Note", "field.designation": "Name", "field.status": "Status", "field.category": "Category", "field.priority": "Priority", "field.plannedAmount": "Planned amount", "field.actualAmount": "Actual costs", "field.notes": "Notes",
    "type.house": "House", "type.car": "Car", "type.property": "Property", "type.interior": "Interior", "type.project": "Custom project", "category.general": "General", "category.house": "House", "category.garden": "Garden", "category.interior": "Interior", "category.misc": "Other", "project.none": "No project",
    "documents.kicker": "Financial documents", "documents.title": "Invoices & Payments", "documents.total": "{amount} paid", "documents.add": "Add document", "documents.invoice": "Invoice", "documents.payment": "Payment", "documents.type": "Document type", "documents.date": "Date", "documents.reference": "Reference", "documents.referencePlaceholder": "Invoice number / reference", "documents.amount": "Amount", "documents.paymentMethod": "Payment method", "documents.cash": "Cash", "documents.bank": "Bank/non-cash", "documents.note": "Document note", "documents.remove": "Remove document", "documents.attachment": "Invoice file",
    "items.kicker": "Managed independently", "items.count": "{count} items", "items.description": "Systems, appliances and equipment linked to projects and investments.", "items.new": "New item", "items.empty": "No items added yet", "items.noInvestment": "No investment linked", "items.unknown": "No manufacturer specified", "items.serial": "Serial number", "items.location": "Location", "items.warranty": "Warranty until", "items.linkedOne": "1 item", "items.linkedMany": "{count} items", "items.filteredBy": "Linked to {name}", "items.clearFilter": "Clear filter", "items.owners": "Owners/users", "items.usageValue": "Usage reading", "items.usageUnit": "Usage unit", "items.totalCost": "Lifetime cost", "items.costPerMonth": "Cost/month", "items.costPerUnit": "Cost/{unit}", "editor.item": "Item", "field.investment": "Investment", "field.manufacturer": "Manufacturer", "field.model": "Model", "field.serialNumber": "Serial number", "field.purchaseDate": "Purchase date", "field.warrantyUntil": "Warranty until", "field.location": "Location",
    "itemType.technical": "Building system", "itemType.appliance": "Appliance", "itemType.vehicle": "Vehicle", "itemType.furniture": "Furniture", "itemType.other": "Other",
    "appointments.kicker": "Maintenance & dates", "appointments.title": "Appointments", "appointments.upcoming": "Upcoming appointments", "appointments.none": "No upcoming appointments", "appointments.add": "Add appointment", "appointments.name": "Description", "appointments.date": "Next date", "appointments.recurrence": "Recurrence", "appointments.once": "One-time", "appointments.monthly": "Monthly", "appointments.quarterly": "Quarterly", "appointments.halfYearly": "Every six months", "appointments.yearly": "Yearly", "appointments.complete": "Mark as completed", "appointments.overdue": "Overdue", "appointments.dueSoon": "Due soon", "appointments.scheduled": "Scheduled", "appointments.remove": "Remove appointment",
    "files.kicker": "Documents", "files.title": "Files & manuals", "files.add": "Upload file", "files.open": "Open file", "files.remove": "Remove file", "files.empty": "No file attached yet", "files.uploading": "Uploading file …", "files.tooLarge": "The file must not exceed 20 MB", "files.unsupported": "PDF, images, text and Word files are supported", "files.uploadFailed": "The file could not be uploaded", "files.countOne": "1 file", "files.countMany": "{count} files",
    "users.kicker": "Account access", "users.count": "{count} users", "users.description": "Manage roles and visible projects centrally.", "users.new": "New user", "users.displayName": "Display name", "users.role": "Role", "users.projects": "Visible projects & assets", "users.allProjects": "All projects (administrator)", "users.active": "Active", "users.inactive": "Disabled", "users.passwordHint": "Leave blank to keep the current password", "users.saved": "User saved", "users.error": "The user could not be saved",
    "accounts.kicker": "Account overview", "accounts.count": "{count} accounts", "accounts.new": "New account", "accounts.balance": "Balance", "accounts.opening": "Opening balance", "accounts.owners": "Account owners", "accounts.shared": "Shared", "accounts.rules": "Automatic bookings", "accounts.addRule": "Add booking rule", "accounts.booking": "Booking", "accounts.bookings": "Bookings", "accounts.addBooking": "Add booking", "accounts.deposit": "Deposit", "accounts.withdrawal": "Withdrawal", "accounts.description": "Description", "accounts.invoice": "Linked invoice", "accounts.noInvoice": "No invoice", "accounts.empty": "No accounts yet", "accounts.hasBookings": "The account contains bookings and cannot be deleted",
    "offers.kicker": "Offer management", "offers.count": "{count} offers", "offers.new": "New offer", "offers.vendor": "Vendor", "offers.validUntil": "Valid until", "offers.status": "Offer status", "offers.open": "Open", "offers.accepted": "Accepted", "offers.rejected": "Rejected", "offers.invoices": "Linked invoices", "offers.empty": "No offers yet",
    "todos.kicker": "Task overview", "todos.count": "{count} ToDos", "todos.new": "New ToDo", "todos.assignees": "Assignees", "todos.source": "Linked source", "todos.due": "Due date", "todos.open": "Open", "todos.done": "Done", "todos.create": "Create ToDo", "todos.empty": "No open ToDos", "todos.priorityHigh": "High", "todos.priorityMedium": "Medium", "todos.priorityLow": "Low",
    "toast.saved": "Changes saved", "toast.offline": "{message} · File storage offline", "toast.updated": "Entry updated", "toast.created": "Entry created", "toast.deleted": "Entry deleted", "toast.appointmentCompleted": "Appointment marked as completed", "toast.backup": "Data backup created", "error.projectHasInvestments": "The project contains investments or items and cannot be deleted", "error.load": "The app could not be loaded: {message}", "confirm.delete": "Delete this entry?"
  }
};
const STATUS = {
  completed: { key: "status.completed", className: "status-completed" },
  ongoing: { key: "status.ongoing", className: "status-ongoing" },
  planned: { key: "status.planned", className: "status-planned" },
};
const COLORS = ["#1f6b4f", "#477a91", "#a65f4d", "#81713d", "#586a5e"];
const getApp = () => document.querySelector("#app");
const dialog = document.querySelector("#editor-dialog");
const form = document.querySelector("#editor-form");
const fields = document.querySelector("#form-fields");
let state;
let editing = null;
let statusFilter = "all";
let projectFilter = "all";
let itemProjectFilter = "all";
let itemInvestmentFilter = null;
let pendingInvestmentId = null;
let searchTerm = "";
let language = localStorage.getItem(LANGUAGE_KEY) || (navigator.language.toLowerCase().startsWith("de") ? "de" : "en");
let pendingUploads = new Set();
let removedUploads = new Set();
let editorInitialFiles = new Set();
let editorCommitted = false;
let currentUser = null;
let shellBound = false;
let managedUsers = [];
let userOptions = [];
let todoContext = null;
let serverRevision = null;
let syncIntervalId = null;
let syncInProgress = false;
const SYNC_INTERVAL_MS = 30000;

const t = (key, values = {}) => Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), TRANSLATIONS[language][key] || key);
const translateDataLabel = value => t({ Haus: "type.house", Auto: "type.car", Immobilie: "type.property", Einrichtung: "type.interior", Projekt: "type.project", Allgemein: "category.general", Garten: "category.garden", Inneneinrichtung: "category.interior", Sonstiges: "category.misc" }[value] || "", {}) || value;
const money = value => new Intl.NumberFormat(language === "de" ? "de-AT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value || 0);
const preciseMoney = value => new Intl.NumberFormat(language === "de" ? "de-AT" : "en-GB", { style: "currency", currency: "EUR" }).format(value || 0);
const escapeHtml = value => String(value ?? "").replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
const id = prefix => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
const projectName = projectId => state.projects.find(project => project.id === projectId)?.name || t("project.none");
const investmentName = investmentId => state.investments.find(investment => investment.id === investmentId)?.name || t("items.noInvestment");
const currentView = () => ["dashboard", "projects", "investments", "items", "budgets", "accounts", "offers", "todos", "users"].includes(location.hash.slice(1)) && (location.hash !== "#users" || currentUser?.role === "admin") ? location.hash.slice(1) : "dashboard";

async function initialize() {
  updateStaticTranslations();
  document.querySelector("#login-form").addEventListener("submit", login);
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
  try {
    const response = await fetch("api/auth/me", { cache: "no-store" });
    if (!response.ok) { showLogin(); return; }
    currentUser = (await response.json()).user;
    await initializeAuthenticated();
  } catch {
    showLogin(t("auth.connection"));
  }
}

async function initializeAuthenticated() {
  const response = await fetch("api/data", { cache: "no-store" });
  if (!response.ok) throw new Error(t("auth.connection"));
  const payload = await response.json();
  state = payload.data;
  serverRevision = payload.revision || null;
  ["items", "accounts", "bookings", "offers", "todos"].forEach(collection => { state[collection] ||= []; });
  const optionsResponse = await fetch("api/user-options", { cache: "no-store" });
  userOptions = optionsResponse.ok ? (await optionsResponse.json()).users : [];
  document.querySelector("#login-screen").hidden = true;
  document.querySelector("#app-shell").hidden = false;
  document.querySelector("#current-user-name").textContent = currentUser.displayName;
  document.querySelector("#current-user-role").textContent = t(`role.${currentUser.role}`);
  document.querySelectorAll("[data-admin-only]").forEach(element => { element.hidden = currentUser.role !== "admin"; });
  document.querySelector("#quick-add").hidden = currentUser.role === "viewer";
  if (!shellBound) bindShell();
  startBackgroundSync();
  flushSyncQueue({ silent: true });
  render();
  if (currentUser.mustChangePassword) toast(t("auth.changePassword"));
}

function showLogin(message = "") {
  document.querySelector("#app-shell").hidden = true;
  document.querySelector("#login-screen").hidden = false;
  document.querySelector("#login-error").textContent = message;
}

async function login(event) {
  event.preventDefault();
  const loginForm = event.currentTarget;
  const formData = new FormData(loginForm);
  const response = await fetch("api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(formData)) }).catch(() => null);
  if (!response?.ok) { showLogin(response ? t("auth.invalid") : t("auth.connection")); return; }
  currentUser = (await response.json()).user;
  loginForm.reset();
  await initializeAuthenticated();
}

async function logout() {
  await fetch("api/auth/logout", { method: "POST" });
  stopBackgroundSync();
  currentUser = null;
  state = null;
  serverRevision = null;
  location.hash = "dashboard";
  showLogin();
}

function persist(messageKey = "toast.saved") {
  const serialized = JSON.stringify(state);
  localStorage.setItem(STORAGE_KEY, serialized);
  enqueueSync(serialized, serverRevision);
  render();
  flushSyncQueue({ successMessageKey: messageKey });
}

async function saveToProject(serialized, revisionOverride = serverRevision) {
  const headers = { "Content-Type": "application/json; charset=utf-8" };
  if (revisionOverride) headers["If-Match-Revision"] = revisionOverride;
  const response = await fetch("api/data", {
    method: "PUT",
    headers,
    body: serialized,
  });
  const payload = await response.json().catch(() => ({}));
  if (response.status === 409 && payload?.error === "SYNC_CONFLICT") {
    const conflictError = new Error("SYNC_CONFLICT");
    conflictError.code = "SYNC_CONFLICT";
    conflictError.payload = payload;
    throw conflictError;
  }
  if (!response.ok) throw new Error("Speichern fehlgeschlagen");
  return payload;
}

function readSyncQueue() {
  try {
    const parsed = JSON.parse(localStorage.getItem(SYNC_QUEUE_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(entry => entry && typeof entry.serialized === "string");
  } catch {
    return [];
  }
}

function writeSyncQueue(queue) {
  localStorage.setItem(SYNC_QUEUE_KEY, JSON.stringify(queue));
}

function enqueueSync(serialized, baseRevision) {
  const queue = [{ serialized, baseRevision: baseRevision || null, createdAt: Date.now() }];
  writeSyncQueue(queue);
}

function clearSyncQueue() {
  writeSyncQueue([]);
}

async function flushSyncQueue({ successMessageKey = null, silent = false } = {}) {
  if (syncInProgress || !currentUser) return;
  const queue = readSyncQueue();
  if (!queue.length) return;
  syncInProgress = true;
  try {
    const next = queue[0];
    const result = await saveToProject(next.serialized, next.baseRevision);
    if (result?.revision) serverRevision = result.revision;
    clearSyncQueue();
    if (successMessageKey && !silent) toast(t(successMessageKey));
  } catch (error) {
    if (error?.code === "SYNC_CONFLICT" && error?.payload?.data) {
      clearSyncQueue();
      state = error.payload.data;
      serverRevision = error.payload.revision || serverRevision;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      render();
      if (!silent) toast(syncConflictMessage());
      return;
    }
    if (successMessageKey && !silent) toast(t("toast.offline", { message: t(successMessageKey) }));
  } finally {
    syncInProgress = false;
  }
}

function syncConflictMessage() {
  return language === "de"
    ? "Daten wurden auf einem anderen Geraet geaendert. Die aktuelle Serverversion wurde geladen."
    : "Data was changed on another device. The latest server version was loaded.";
}

function syncUpdatedMessage() {
  return language === "de"
    ? "Aenderungen von einem anderen Geraet wurden synchronisiert."
    : "Changes from another device were synchronized.";
}

function startBackgroundSync() {
  stopBackgroundSync();
  syncIntervalId = setInterval(syncFromServer, SYNC_INTERVAL_MS);
}

function stopBackgroundSync() {
  if (!syncIntervalId) return;
  clearInterval(syncIntervalId);
  syncIntervalId = null;
}

async function syncFromServer() {
  if (syncInProgress || !currentUser || !state || editing || document.hidden) return;
  await flushSyncQueue({ silent: true });
  if (readSyncQueue().length) return;
  syncInProgress = true;
  try {
    const response = await fetch("api/data", { cache: "no-store" });
    if (!response.ok) return;
    const payload = await response.json();
    if (!payload?.data) return;
    if (serverRevision && payload.revision === serverRevision) return;
    if (!serverRevision) {
      serverRevision = payload.revision || null;
      return;
    }
    state = payload.data;
    serverRevision = payload.revision || serverRevision;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    render();
    toast(syncUpdatedMessage());
  } catch {
    // Ignore periodic sync errors and keep local state.
  } finally {
    syncInProgress = false;
  }
}

function totals(projectId = null) {
  const rows = projectId ? state.investments.filter(item => item.projectId === projectId) : state.investments;
  const current = rows.filter(item => item.status !== "planned");
  const spent = current.reduce((sum, item) => sum + Number(item.actualAmount || 0), 0);
  const forecast = current.reduce((sum, item) => sum + (item.status === "completed" ? Number(item.actualAmount || 0) : Math.max(Number(item.plannedAmount || 0), Number(item.actualAmount || 0))), 0);
  const planned = rows.filter(item => item.status === "planned").reduce((sum, item) => sum + Number(item.plannedAmount || 0), 0);
  const budget = state.budgets.filter(item => !projectId || item.projectId === projectId).reduce((sum, item) => sum + Number(item.amount || 0), 0);
  return { spent, forecast, planned, budget, open: Math.max(forecast - spent, 0), balance: budget - Math.max(forecast - spent, 0) };
}

function bindShell() {
  shellBound = true;
  window.addEventListener("online", () => {
    flushSyncQueue({ silent: true });
    syncFromServer();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) {
      flushSyncQueue({ silent: true });
      syncFromServer();
    }
  });
  window.addEventListener("hashchange", () => {
    document.body.classList.remove("menu-open");
    if (!state || !currentUser) return;
    render();
    if (pendingInvestmentId) {
      const investment = state.investments.find(entry => entry.id === pendingInvestmentId);
      pendingInvestmentId = null;
      if (investment) openEditor("investment", investment);
    }
  });
  document.querySelector("#menu-button").addEventListener("click", () => document.body.classList.toggle("menu-open"));
  document.querySelector("#mobile-backdrop").addEventListener("click", () => document.body.classList.remove("menu-open"));
  document.querySelector("#quick-add").addEventListener("click", () => openEditor(currentView() === "projects" ? "project" : currentView() === "items" ? "item" : currentView() === "budgets" ? "budget" : "investment"));
  document.querySelector("#global-search").addEventListener("input", event => { searchTerm = event.target.value.trim().toLowerCase(); if (!["investments", "items"].includes(currentView()) && searchTerm) location.hash = "investments"; else render(); });
  document.querySelector("#export-button").addEventListener("click", exportData);
  document.querySelector("#logout-button").addEventListener("click", logout);
  document.querySelector("#theme-toggle").addEventListener("click", toggleTheme);
  document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.language)));
  updateStaticTranslations();
  updateThemeToggle();
  form.addEventListener("submit", saveEditor);
  form.querySelectorAll('[value="cancel"]').forEach(button => button.addEventListener("click", event => { event.preventDefault(); dialog.close(); }));
  dialog.addEventListener("close", cleanupAbandonedUploads);
  getApp()?.addEventListener("click", handleAppClick);
  getApp()?.addEventListener("change", handleAppChange);
}

function setLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem(LANGUAGE_KEY, language);
  updateStaticTranslations();
  updateThemeToggle();
  if (currentUser) document.querySelector("#current-user-role").textContent = t(`role.${currentUser.role}`);
  render();
}

function updateStaticTranslations() {
  document.documentElement.lang = language;
  document.title = language === "de" ? "Kontur · Vermögen im Blick" : "Kontur · Assets at a glance";
  document.querySelectorAll("[data-i18n]").forEach(element => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  document.querySelectorAll("[data-i18n-aria]").forEach(element => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
  document.querySelectorAll("[data-language]").forEach(button => {
    const active = button.dataset.language === language;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function toggleTheme() {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  document.querySelector("#theme-color").content = theme === "dark" ? "#121816" : "#f4f2ec";
  updateThemeToggle();
}

function updateThemeToggle() {
  const dark = document.documentElement.dataset.theme === "dark";
  document.querySelector("#theme-icon").textContent = dark ? "☀" : "☾";
  document.querySelector("#theme-label").textContent = t(dark ? "theme.light" : "theme.dark");
  document.querySelector("#theme-toggle").setAttribute("aria-label", t(dark ? "theme.activateLight" : "theme.activateDark"));
}

function render() {
  if (!state || !currentUser) return;
  const view = currentView();
  const titles = { dashboard: [t("title.dashboard.eyebrow"), t("title.dashboard")], projects: [t("title.projects.eyebrow"), t("title.projects")], investments: [t("title.investments.eyebrow"), t("title.investments")], items: [t("title.items.eyebrow"), t("title.items")], budgets: [t("title.budgets.eyebrow"), t("title.budgets")], accounts: [t("title.accounts.eyebrow"), t("title.accounts")], offers: [t("title.offers.eyebrow"), t("title.offers")], todos: [t("title.todos.eyebrow"), t("title.todos")], users: [t("title.users.eyebrow"), t("title.users")] };
  document.querySelector("#eyebrow").textContent = titles[view][0];
  document.querySelector("#page-title").textContent = titles[view][1];
  document.querySelectorAll(".main-nav a").forEach(link => link.classList.toggle("active", link.dataset.view === view));
  ({ dashboard: renderDashboard, projects: renderProjects, investments: renderInvestments, items: renderItems, budgets: renderBudgets, accounts: renderAccounts, offers: renderOffers, todos: renderTodos, users: renderUsers })[view]();
}

async function renderUsers() {
  getApp().innerHTML = `<div class="loading">${t("shell.loading")}</div>`;
  const response = await fetch("api/users", { cache: "no-store" });
  if (!response.ok) { location.hash = "dashboard"; return; }
  managedUsers = (await response.json()).users;
  const rows = managedUsers.map(user => `<tr data-user-id="${user.id}"><td class="item-name"><strong>${escapeHtml(user.displayName)}</strong><small>${escapeHtml(user.username)}</small></td><td>${t(`role.${user.role}`)}</td><td>${user.role === "admin" ? t("users.allProjects") : user.projectIds.map(projectName).join(", ") || "–"}</td><td><span class="status ${user.active ? "status-completed" : "status-ongoing"}">${t(user.active ? "users.active" : "users.inactive")}</span></td></tr>`).join("");
  getApp().innerHTML = `<div class="section-head"><div><span class="section-kicker">${t("users.kicker")}</span><h2>${t("users.count", { count: managedUsers.length })}</h2><p>${t("users.description")}</p></div><button class="secondary-button" data-action="add-user">＋ ${t("common.add")}</button></div><table class="data-table user-table"><thead><tr><th>${t("auth.username")}</th><th>${t("users.role")}</th><th>${t("users.projects")}</th><th>${t("field.status")}</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function renderAccounts() {
  const accountCards = state.accounts.map(account => `<article class="account-card" data-account-id="${account.id}"><small>${escapeHtml(projectName(account.projectId))}</small><h3>${escapeHtml(account.name)}</h3><strong>${preciseMoney(accountBalance(account.id))}</strong><div>${ownerNames(account.ownerIds)}</div></article>`).join("");
  const bookings = [...state.bookings].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 100);
  const bookingRows = bookings.map(booking => `<tr data-booking-id="${booking.id}"><td>${formatDate(booking.date)}</td><td class="item-name"><strong>${escapeHtml(booking.description || t(`accounts.${booking.type}`))}</strong><small>${escapeHtml(accountName(booking.accountId))}${booking.invoiceId ? ` · ${escapeHtml(invoiceName(booking.invoiceId))}` : ""}</small></td><td><span class="status ${booking.type === "deposit" ? "status-completed" : "status-ongoing"}">${t(`accounts.${booking.type}`)}</span></td><td class="amount">${booking.type === "deposit" ? "+" : "−"} ${preciseMoney(booking.amount)}</td></tr>`).join("");
  getApp().innerHTML = `<div class="section-head"><div><span class="section-kicker">${t("accounts.kicker")}</span><h2>${t("accounts.count", { count: state.accounts.length })}</h2></div>${currentUser.role !== "viewer" ? `<div class="head-actions"><button class="secondary-button" data-action="add-booking">＋ ${t("accounts.addBooking")}</button><button class="primary-button" data-action="add-account">＋ ${t("accounts.new")}</button></div>` : ""}</div><div class="account-grid">${accountCards || `<button class="add-card" data-action="add-account">＋ ${t("accounts.new")}</button>`}</div><section class="account-bookings"><div class="section-head"><h2>${t("accounts.bookings")}</h2></div><table class="data-table"><thead><tr><th>${t("documents.date")}</th><th>${t("accounts.description")}</th><th>${t("field.type")}</th><th class="amount">${t("documents.amount")}</th></tr></thead><tbody>${bookingRows || `<tr><td colspan="4"><div class="compact-empty">${t("accounts.bookings")}: 0</div></td></tr>`}</tbody></table></section>`;
}

function accountBalance(accountId) {
  const account = state.accounts.find(entry => entry.id === accountId);
  return Number(account?.openingBalance || 0) + state.bookings.filter(booking => booking.accountId === accountId).reduce((sum, booking) => sum + (booking.type === "deposit" ? Number(booking.amount) : -Number(booking.amount)), 0);
}

function accountName(accountId) {
  return state.accounts.find(account => account.id === accountId)?.name || "–";
}

function ownerNames(ownerIds = []) {
  const names = ownerIds.map(ownerId => userOptions.find(user => user.id === ownerId)?.displayName).filter(Boolean);
  return escapeHtml(names.join(", ") || "–");
}

function invoiceOptions(selectedId = "") {
  return state.investments.flatMap(investment => (investment.documents || []).filter(document => document.type === "invoice").map(document => [document.id, `${investment.name}: ${document.reference || preciseMoney(document.amount)}`])).map(([value, label]) => `<option value="${value}" ${value === selectedId ? "selected" : ""}>${escapeHtml(label)}</option>`).join("");
}

function invoiceName(invoiceId) {
  for (const investment of state.investments) {
    const invoice = (investment.documents || []).find(document => document.id === invoiceId);
    if (invoice) return invoice.reference || investment.name;
  }
  return "–";
}

function renderOffers() {
  const rows = state.offers.map(offer => `<tr data-offer-id="${offer.id}"><td class="item-name"><strong>${escapeHtml(offer.title)}</strong><small>${escapeHtml(offer.vendor || "–")} · ${escapeHtml(projectName(offer.projectId))}</small></td><td>${offer.investmentId ? escapeHtml(investmentName(offer.investmentId)) : offer.itemId ? escapeHtml(state.items.find(item => item.id === offer.itemId)?.name || "–") : "–"}</td><td><span class="status ${offer.status === "accepted" ? "status-completed" : offer.status === "rejected" ? "status-ongoing" : "status-planned"}">${t(`offers.${offer.status || "open"}`)}</span></td><td class="amount">${preciseMoney(offer.amount)}</td><td><button class="secondary-button compact-button" data-create-todo-offer="${offer.id}">＋ ${t("todos.create")}</button></td></tr>`).join("");
  getApp().innerHTML = `<div class="section-head"><div><span class="section-kicker">${t("offers.kicker")}</span><h2>${t("offers.count", { count: state.offers.length })}</h2></div>${currentUser.role !== "viewer" ? `<button class="primary-button" data-action="add-offer">＋ ${t("offers.new")}</button>` : ""}</div><table class="data-table"><thead><tr><th>${t("offers.new")}</th><th>${t("field.investment")}</th><th>${t("offers.status")}</th><th class="amount">${t("documents.amount")}</th><th></th></tr></thead><tbody>${rows || `<tr><td colspan="5"><div class="empty-state">${t("offers.empty")}</div></td></tr>`}</tbody></table>`;
}

function renderTodos() {
  const openTodos = state.todos.filter(todo => todo.status !== "done").sort((a, b) => (a.dueDate || "9999").localeCompare(b.dueDate || "9999") || Number(a.priority || 9) - Number(b.priority || 9));
  const rows = openTodos.map(todo => `<tr data-todo-id="${todo.id}"><td class="item-name"><strong>${escapeHtml(todo.title)}</strong><small>${escapeHtml(todoSourceName(todo))} · ${escapeHtml(projectName(todo.projectId))}</small></td><td>${todo.dueDate ? formatDate(todo.dueDate) : "–"}</td><td>${t({ 1: "todos.priorityHigh", 2: "todos.priorityMedium", 3: "todos.priorityLow" }[todo.priority] || "todos.priorityMedium")}</td><td>${ownerNames(todo.assigneeIds)}</td><td><button class="icon-button appointment-complete" data-complete-todo="${todo.id}" title="${t("todos.done")}">✓</button></td></tr>`).join("");
  getApp().innerHTML = `<div class="section-head"><div><span class="section-kicker">${t("todos.kicker")}</span><h2>${t("todos.count", { count: openTodos.length })}</h2></div>${currentUser.role !== "viewer" ? `<button class="primary-button" data-action="add-todo">＋ ${t("todos.new")}</button>` : ""}</div><table class="data-table"><thead><tr><th>${t("todos.new")}</th><th>${t("todos.due")}</th><th>${t("field.priority")}</th><th>${t("todos.assignees")}</th><th></th></tr></thead><tbody>${rows || `<tr><td colspan="5"><div class="empty-state">${t("todos.empty")}</div></td></tr>`}</tbody></table>`;
}

function todoSourceName(todo) {
  if (todo.sourceType === "item") return state.items.find(item => item.id === todo.sourceId)?.name || "–";
  if (todo.sourceType === "offer") return state.offers.find(offer => offer.id === todo.sourceId)?.title || "–";
  if (todo.sourceType === "investment") return investmentName(todo.sourceId);
  return "–";
}

function renderItems() {
  const items = state.items.filter(item => {
    const appointments = (item.appointments || []).map(appointment => appointment.title).join(" ");
    const searchable = `${item.name} ${item.type} ${item.manufacturer || ""} ${item.model || ""} ${item.serialNumber || ""} ${item.location || ""} ${appointments} ${projectName(item.projectId)} ${investmentName(item.investmentId)}`.toLowerCase();
    return (itemProjectFilter === "all" || item.projectId === itemProjectFilter) && (!itemInvestmentFilter || item.investmentId === itemInvestmentFilter) && (!searchTerm || searchable.includes(searchTerm));
  }).sort((a, b) => a.name.localeCompare(b.name, language));
  const projectOptions = state.projects.map(project => `<option value="${project.id}" ${itemProjectFilter === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("");
  const upcoming = upcomingAppointments().slice(0, 8);
  const filteredInvestment = state.investments.find(investment => investment.id === itemInvestmentFilter);
  getApp().innerHTML = `
    <div class="section-head"><div><span class="section-kicker">${t("items.kicker")}</span><h2>${t("items.count", { count: items.length })}</h2><p>${t("items.description")}</p></div><button class="secondary-button" data-action="add-item">＋ ${t("common.add")}</button></div>
    <div class="toolbar"><div>${filteredInvestment ? `<button class="active-context" data-clear-item-filter aria-label="${t("items.clearFilter")}"><span>${t("items.filteredBy", { name: escapeHtml(filteredInvestment.name) })}</span> ×</button>` : ""}</div><select id="item-project-filter" aria-label="${t("investments.filterProject")}"><option value="all">${t("investments.allProjects")}</option>${projectOptions}</select></div>
    <div class="items-layout">
      <section class="item-grid">${items.length ? items.map(itemCard).join("") : `<button class="add-card item-add-card" data-action="add-item">＋ ${t("items.new")}</button>`}</section>
      <aside class="panel appointment-panel"><div class="section-head"><div><span class="section-kicker">${t("appointments.kicker")}</span><h2>${t("appointments.upcoming")}</h2></div></div><div class="appointment-list">${upcoming.length ? upcoming.map(upcomingAppointmentRow).join("") : `<div class="compact-empty">${t("appointments.none")}</div>`}</div></aside>
    </div>`;
}

function itemCard(item) {
  const nextAppointment = activeAppointments(item)[0];
  const subtitle = [item.manufacturer, item.model].filter(Boolean).join(" · ") || t("items.unknown");
  const fileCount = (item.files || []).length;
  const lifetimeCost = itemLifetimeCost(item);
  const months = item.purchaseDate ? Math.max(1, monthsSince(item.purchaseDate)) : null;
  return `<article class="item-card" data-item-id="${item.id}">
    <div class="item-card-head"><span class="item-symbol">▣</span><span class="item-kind">${t(`itemType.${item.type || "other"}`)}</span></div>
    <h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(subtitle)}</p>
    <div class="item-relations"><span>${escapeHtml(projectName(item.projectId))}</span>${item.investmentId ? `<button type="button" class="relation-link" data-open-investment="${item.investmentId}">${escapeHtml(investmentName(item.investmentId))} ↗</button>` : `<span>${t("items.noInvestment")}</span>`}${fileCount ? `<span>${t(fileCount === 1 ? "files.countOne" : "files.countMany", { count: fileCount })}</span>` : ""}</div>
    <div class="item-cost-grid"><span><small>${t("items.totalCost")}</small><strong>${preciseMoney(lifetimeCost)}</strong></span>${months ? `<span><small>${t("items.costPerMonth")}</small><strong>${preciseMoney(lifetimeCost / months)}</strong></span>` : ""}${item.usageValue ? `<span><small>${t("items.costPerUnit", { unit: escapeHtml(item.usageUnit || "unit") })}</small><strong>${preciseMoney(lifetimeCost / Number(item.usageValue))}</strong></span>` : ""}</div>
    ${item.location ? `<div class="item-detail"><small>${t("items.location")}</small><strong>${escapeHtml(item.location)}</strong></div>` : ""}
    ${nextAppointment ? `<div class="item-next ${appointmentState(nextAppointment).className}"><small>${t("appointments.date")}</small><strong>${formatDate(nextAppointment.date)}</strong><span>${escapeHtml(nextAppointment.title)}</span></div>` : `<div class="item-next"><small>${t("appointments.title")}</small><span>${t("appointments.none")}</span></div>`}
    ${currentUser.role !== "viewer" ? `<button class="item-todo-button" data-create-todo-item="${item.id}">＋ ${t("todos.create")}</button>` : ""}
  </article>`;
}

function itemLifetimeCost(item) {
  const investmentCost = state.investments.find(investment => investment.id === item.investmentId)?.actualAmount || 0;
  const invoiceCost = (item.documents || []).filter(document => document.paid || document.type === "payment").reduce((sum, document) => sum + Number(document.amount || 0), 0);
  return Number(investmentCost) + invoiceCost;
}

function monthsSince(dateValue) {
  const start = new Date(`${dateValue}T00:00:00`);
  const now = new Date();
  return Math.max(0, (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth() + 1);
}

function upcomingAppointmentRow(entry) {
  const status = appointmentState(entry.appointment);
  return `<div class="appointment-item"><div class="appointment-date ${status.className}"><strong>${formatDate(entry.appointment.date, { day: "2-digit" })}</strong><small>${formatDate(entry.appointment.date, { month: "short" })}</small></div><div><strong>${escapeHtml(entry.appointment.title)}</strong><small>${escapeHtml(entry.item.name)} · ${t(status.key)}</small></div><button class="icon-button appointment-complete" data-complete-item="${entry.item.id}" data-complete-appointment="${entry.appointment.id}" aria-label="${t("appointments.complete")}" title="${t("appointments.complete")}">✓</button></div>`;
}

function activeAppointments(item) {
  return (item.appointments || []).filter(appointment => !appointment.completed && appointment.date).sort((a, b) => a.date.localeCompare(b.date));
}

function upcomingAppointments() {
  return state.items.flatMap(item => activeAppointments(item).map(appointment => ({ item, appointment }))).sort((a, b) => a.appointment.date.localeCompare(b.appointment.date));
}

function appointmentState(appointment) {
  const today = new Date().toISOString().slice(0, 10);
  const soon = new Date();
  soon.setDate(soon.getDate() + 30);
  const soonDate = soon.toISOString().slice(0, 10);
  if (appointment.date < today) return { key: "appointments.overdue", className: "appointment-overdue" };
  if (appointment.date <= soonDate) return { key: "appointments.dueSoon", className: "appointment-soon" };
  return { key: "appointments.scheduled", className: "appointment-scheduled" };
}

function formatDate(value, options = { day: "2-digit", month: "2-digit", year: "numeric" }) {
  if (!value) return "–";
  return new Intl.DateTimeFormat(language === "de" ? "de-AT" : "en-GB", options).format(new Date(`${value}T00:00:00`));
}

function metric(label, value, note, symbol, color) {
  return `<article class="metric" style="--accent:${color}"><div class="metric-label"><span>${label}</span><span class="metric-symbol">${symbol}</span></div><div class="metric-value">${money(value)}</div><small>${note}</small></article>`;
}

function renderDashboard() {
  const sum = totals();
  const plannedRows = state.investments.filter(item => item.status === "planned").sort((a, b) => (a.priority || 99) - (b.priority || 99)).slice(0, 5);
  const maintenanceRows = upcomingAppointments().slice(0, 3);
  const projectCards = state.projects.slice(0, 3).map(project => {
    const projectTotals = totals(project.id);
    return `<a class="project-mini" href="#investments" data-project-link="${project.id}"><small>${escapeHtml(translateDataLabel(project.type))}</small><strong>${escapeHtml(project.name)}</strong><span>${money(projectTotals.forecast)}</span></a>`;
  }).join("");
  const chartTotal = Math.max(sum.forecast + sum.planned, 1);
  const paidPercent = `${Math.min(sum.spent / chartTotal * 100, 100)}%`;
  const forecastPercent = `${Math.min(sum.forecast / chartTotal * 100, 100)}%`;
  getApp().innerHTML = `
    <div class="metric-grid">
      ${metric(t("dashboard.spent"), sum.spent, t("dashboard.spentNote"), "↘", "#1f6b4f")}
      ${metric(t("dashboard.open"), sum.open, t("dashboard.openNote"), "◷", "#db715f")}
      ${metric(t("dashboard.budget"), sum.budget, t("dashboard.budgetNote"), "≡", "#477a91")}
      ${metric(t("dashboard.planned"), sum.planned, t("dashboard.future", { count: state.investments.filter(item => item.status === "planned").length }), "↗", "#b68c2d")}
    </div>
    <div class="dashboard-grid">
      <section class="panel">
        <div class="section-head"><div><span class="section-kicker">${t("dashboard.overview")}</span><h2>${t("dashboard.distribution")}</h2></div><small>${t("dashboard.includingPlan")}</small></div>
        <div class="allocation">
          <div class="donut" style="--paid:${paidPercent};--forecast:${forecastPercent}"><div class="donut-center"><strong>${money(chartTotal)}</strong><small>${t("dashboard.total")}</small></div></div>
          <div class="legend">
            ${legend(t("common.paid"), sum.spent, "#1f6b4f", chartTotal)}
            ${legend(t("common.open"), sum.open, "#f5c85b", chartTotal)}
            ${legend(t("dashboard.later"), sum.planned, "#e4e5df", chartTotal)}
          </div>
        </div>
      </section>
      <section class="panel">
        <div class="section-head"><div><span class="section-kicker">${t("dashboard.next")}</span><h2>${t("dashboard.priorities")}</h2></div><a href="#investments">${t("common.all")}</a></div>
        <div class="priority-list">${plannedRows.length ? plannedRows.map(priorityRow).join("") : `<div class="empty-state">${t("dashboard.noPlans")}</div>`}</div>
      </section>
    </div>
    <section class="project-strip">${projectCards}<button class="add-card" data-action="add-project">＋ ${t("projects.add")}</button></section>
    <section class="panel dashboard-maintenance"><div class="section-head"><div><span class="section-kicker">${t("appointments.kicker")}</span><h2>${t("dashboard.maintenance")}</h2></div><a href="#items">${t("dashboard.manageItems")}</a></div><div class="dashboard-appointment-grid">${maintenanceRows.length ? maintenanceRows.map(upcomingAppointmentRow).join("") : `<div class="compact-empty">${t("appointments.none")}</div>`}</div></section>`;
}

function legend(label, value, color, total) {
  return `<div class="legend-row"><i style="--color:${color}"></i><span>${label} · ${Math.round(value / total * 100)} %</span><strong>${money(value)}</strong></div>`;
}

function priorityRow(item) {
  return `<div class="priority-item" data-id="${item.id}"><span class="priority-badge">${item.priority || "–"}</span><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(projectName(item.projectId))} · ${escapeHtml(translateDataLabel(item.category))}</small></div><span>${money(item.plannedAmount)}</span></div>`;
}

function renderProjects() {
  const cards = state.projects.map(project => {
    const sum = totals(project.id);
    const count = state.investments.filter(item => item.projectId === project.id).length;
    const categories = projectCategoryTotals(project.id).map(([category, amount]) => `<span><small>${escapeHtml(translateDataLabel(category))}</small><strong>${money(amount)}</strong></span>`).join("");
    return `<article class="project-card" data-project="${project.id}"><div class="project-color" style="--project-color:${project.color}"></div><div class="project-body"><div class="project-type">${escapeHtml(translateDataLabel(project.type))}</div><h3>${escapeHtml(project.name)}</h3><p>${escapeHtml(project.description || t("projects.none"))}</p><div class="project-amount">${money(sum.forecast)}</div><div class="project-meta">${t("projects.meta", { count, amount: money(sum.planned) })}</div><div class="category-costs">${categories}</div><button class="text-button" data-edit-project="${project.id}" style="color:var(--green);margin-top:14px">${t("common.edit")}</button></div></article>`;
  }).join("");
  getApp().innerHTML = `<div class="section-head"><div><span class="section-kicker">${t("projects.kicker")}</span><h2>${t("projects.count", { count: state.projects.length })}</h2><p>${t("projects.description")}</p></div><button class="secondary-button" data-action="add-project">＋ ${t("common.add")}</button></div><div class="project-grid">${cards}<button class="add-card" data-action="add-project">＋ ${t("projects.new")}</button></div>`;
}

function projectCategoryTotals(projectId) {
  const totalsByCategory = new Map();
  state.investments.filter(investment => investment.projectId === projectId && investment.status !== "planned").forEach(investment => {
    const amount = investment.status === "completed" ? Number(investment.actualAmount || 0) : Math.max(Number(investment.actualAmount || 0), Number(investment.plannedAmount || 0));
    totalsByCategory.set(investment.category || "Allgemein", (totalsByCategory.get(investment.category || "Allgemein") || 0) + amount);
  });
  return [...totalsByCategory.entries()].sort((a, b) => b[1] - a[1]);
}

function filteredInvestments() {
  return state.investments.filter(item => {
    const documentText = (item.documents || []).map(document => `${document.reference || ""} ${document.notes || ""}`).join(" ");
    const text = `${item.name} ${item.category} ${item.notes} ${documentText} ${projectName(item.projectId)}`.toLowerCase();
    return (statusFilter === "all" || item.status === statusFilter) && (projectFilter === "all" || item.projectId === projectFilter) && (!searchTerm || text.includes(searchTerm));
  }).sort((a, b) => a.status.localeCompare(b.status) || (a.priority || 99) - (b.priority || 99) || a.name.localeCompare(b.name, language));
}

function renderInvestments() {
  const rows = filteredInvestments();
  const filters = [["all", "common.all"], ["ongoing", "status.ongoing"], ["completed", "status.completed"], ["planned", "status.planned"]].map(([value, key]) => `<button class="filter-chip ${statusFilter === value ? "active" : ""}" data-status="${value}">${t(key)}</button>`).join("");
  const options = state.projects.map(project => `<option value="${project.id}" ${projectFilter === project.id ? "selected" : ""}>${escapeHtml(project.name)}</option>`).join("");
  getApp().innerHTML = `
    <div class="toolbar"><div class="filter-group">${filters}</div><select id="project-filter" aria-label="${t("investments.filterProject")}"><option value="all">${t("investments.allProjects")}</option>${options}</select></div>
    <div class="table-wrap"><table class="data-table"><thead><tr><th>${t("investments.position")}</th><th>${t("field.status")}</th><th>${t("investments.progress")}</th><th class="amount">${t("investments.plan")}</th><th class="amount">${t("investments.actual")}</th></tr></thead><tbody>
      ${rows.length ? rows.map(investmentRow).join("") : `<tr><td colspan="5"><div class="empty-state">${t("investments.empty")}</div></td></tr>`}
    </tbody></table></div>`;
}

function investmentRow(item) {
  const progress = item.plannedAmount ? Math.min(item.actualAmount / item.plannedAmount * 100, 100) : item.actualAmount ? 100 : 0;
  const documentCount = (item.documents || []).length;
  const linkedItemCount = state.items.filter(linkedItem => linkedItem.investmentId === item.id).length;
  const linkedItems = linkedItemCount ? ` · <button class="investment-item-link" data-investment-items="${item.id}">${t(linkedItemCount === 1 ? "items.linkedOne" : "items.linkedMany", { count: linkedItemCount })} ↗</button>` : "";
  const schedule = item.status === "planned" ? affordabilitySchedule().get(item.id) : undefined;
  const forecast = item.status === "planned" && state.accounts.some(account => account.projectId === item.projectId) ? `<em>${schedule ? t("investments.affordable", { date: formatDate(schedule) }) : t("investments.unfunded")}</em>` : "";
  return `<tr data-id="${item.id}"><td class="item-name"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(projectName(item.projectId))} · ${escapeHtml(translateDataLabel(item.category))}${documentCount ? ` · ${documentCount} ${t(documentCount === 1 ? "investments.document" : "investments.documents")}` : ""}${linkedItems}</small>${forecast}</td><td><span class="status ${STATUS[item.status].className}">${t(STATUS[item.status].key)}</span></td><td><div class="progress-track"><span style="width:${progress}%"></span></div></td><td class="amount">${money(item.plannedAmount)}</td><td class="amount">${money(item.actualAmount)}</td></tr>`;
}

function affordabilitySchedule() {
  const result = new Map();
  const today = localDateValue(new Date());
  for (const project of state.projects) {
    const accounts = state.accounts.filter(account => account.projectId === project.id);
    if (!accounts.length) continue;
    let balance = accounts.reduce((sum, account) => sum + accountBalance(account.id), 0);
    const queue = state.investments.filter(investment => investment.projectId === project.id && investment.status === "planned").sort((a, b) => Number(a.priority || 999) - Number(b.priority || 999));
    const allocate = date => {
      while (queue.length && balance >= Number(queue[0].plannedAmount || 0)) {
        const investment = queue.shift();
        balance -= Number(investment.plannedAmount || 0);
        result.set(investment.id, date);
      }
    };
    allocate(today);
    const events = [];
    for (const account of accounts) {
      for (const rule of account.recurringRules || []) {
        if (!rule.active || !rule.startDate || !rule.amount) continue;
        const interval = { monthly: 1, quarterly: 3, yearly: 12 }[rule.frequency] || 1;
        let occurrence = rule.startDate;
        while (occurrence <= today) occurrence = addMonths(occurrence, interval);
        for (let count = 0; count < 120 && (!rule.endDate || occurrence <= rule.endDate); count += 1) {
          events.push({ date: occurrence, amount: (rule.type === "withdrawal" ? -1 : 1) * Number(rule.amount) });
          occurrence = addMonths(occurrence, interval);
        }
      }
    }
    events.sort((a, b) => a.date.localeCompare(b.date));
    for (const event of events) {
      if (!queue.length) break;
      balance += event.amount;
      allocate(event.date);
    }
  }
  return result;
}

function renderBudgets() {
  const sum = totals();
  const projectedDeposits = state.budgets.reduce((total, budget) => total + projectedBudgetDeposits(budget), 0);
  const rows = state.budgets.map(item => {
    const projected = projectedBudgetDeposits(item);
    return `<tr data-budget-id="${item.id}"><td class="item-name"><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(projectName(item.projectId))}${item.note ? ` · ${escapeHtml(item.note)}` : ""}${projected ? ` · ${t("budgets.projected", { amount: preciseMoney(projected) })}` : ""}</small></td><td class="amount">${preciseMoney(item.amount)}</td></tr>`;
  }).join("");
  const ratio = sum.budget ? Math.max(0, Math.min(100, (sum.budget - sum.open) / sum.budget * 100)) : 0;
  return getApp().innerHTML = `<div class="budget-layout"><section><div class="section-head"><div><span class="section-kicker">${t("budgets.kicker")}</span><h2>${t("budgets.available")}</h2></div>${currentUser.role !== "viewer" ? `<button class="secondary-button" data-action="add-budget">＋ ${t("editor.budget")}</button>` : ""}</div><table class="data-table"><thead><tr><th>${t("budgets.source")}</th><th class="amount">${t("dashboard.budget")}</th></tr></thead><tbody>${rows || `<tr><td colspan="2"><div class="empty-state">${t("budgets.empty")}</div></td></tr>`}</tbody></table></section><aside><div class="budget-total"><small>${t("budgets.free")}</small><strong>${money(sum.balance)}</strong><div class="budget-scale"><span style="width:${ratio}%"></span></div><div class="budget-projection"><small>${t("budgets.nextYear")}</small><span>+ ${preciseMoney(projectedDeposits)}</span></div></div><div class="budget-note">${t("budgets.note")}</div></aside></div>`;
}

function projectedBudgetDeposits(budget) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const horizon = new Date(today);
  horizon.setFullYear(horizon.getFullYear() + 1);
  return (budget.depositPlans || []).reduce((total, plan) => {
    if (!plan.amount || !plan.startDate) return total;
    const interval = { monthly: 1, quarterly: 3, yearly: 12 }[plan.frequency] || 1;
    let date = new Date(`${plan.startDate}T00:00:00`);
    const end = plan.endDate ? new Date(`${plan.endDate}T00:00:00`) : horizon;
    while (date < today) date = new Date(`${addMonths(localDateValue(date), interval)}T00:00:00`);
    let count = 0;
    while (date < horizon && date <= end && count < 24) {
      count += 1;
      date = new Date(`${addMonths(localDateValue(date), interval)}T00:00:00`);
    }
    return total + count * Number(plan.amount);
  }, 0);
}

function handleAppClick(event) {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "add-user" && currentUser.role === "admin") return openEditor("user");
  if (currentUser.role === "viewer" && !event.target.closest("[data-open-investment], [data-investment-items], [data-clear-item-filter]")) return;
  if (action === "add-account") return openEditor("account");
  if (action === "add-booking") return openEditor("booking");
  if (action === "add-offer") return openEditor("offer");
  if (action === "add-todo") { todoContext = null; return openEditor("todo"); }
  if (action === "add-project") return openEditor("project");
  if (action === "add-item") return openEditor("item");
  if (action === "add-budget") return openEditor("budget");
  const investmentItems = event.target.closest("[data-investment-items]");
  if (investmentItems) {
    event.stopPropagation();
    itemInvestmentFilter = investmentItems.dataset.investmentItems;
    itemProjectFilter = "all";
    location.hash = "items";
    return;
  }
  const openInvestment = event.target.closest("[data-open-investment]");
  if (openInvestment) {
    event.stopPropagation();
    const investment = state.investments.find(entry => entry.id === openInvestment.dataset.openInvestment);
    if (!investment) return;
    if (currentView() === "investments") openEditor("investment", investment);
    else {
      pendingInvestmentId = investment.id;
      location.hash = "investments";
    }
    return;
  }
  if (event.target.closest("[data-clear-item-filter]")) {
    itemInvestmentFilter = null;
    renderItems();
    return;
  }
  const completeAppointment = event.target.closest("[data-complete-appointment]");
  if (completeAppointment) {
    event.stopPropagation();
    return completeItemAppointment(completeAppointment.dataset.completeItem, completeAppointment.dataset.completeAppointment);
  }
  const createTodoItem = event.target.closest("[data-create-todo-item]");
  if (createTodoItem) {
    event.stopPropagation();
    const item = state.items.find(entry => entry.id === createTodoItem.dataset.createTodoItem);
    todoContext = { sourceType: "item", sourceId: item.id, projectId: item.projectId };
    return openEditor("todo");
  }
  const createTodoOffer = event.target.closest("[data-create-todo-offer]");
  if (createTodoOffer) {
    event.stopPropagation();
    const offer = state.offers.find(entry => entry.id === createTodoOffer.dataset.createTodoOffer);
    todoContext = { sourceType: "offer", sourceId: offer.id, projectId: offer.projectId };
    return openEditor("todo");
  }
  const completeTodo = event.target.closest("[data-complete-todo]");
  if (completeTodo) { event.stopPropagation(); return completeTodoEntry(completeTodo.dataset.completeTodo); }
  const statusButton = event.target.closest("[data-status]");
  if (statusButton) { statusFilter = statusButton.dataset.status; return renderInvestments(); }
  const editProject = event.target.closest("[data-edit-project]");
  if (editProject) { event.stopPropagation(); return openEditor("project", state.projects.find(item => item.id === editProject.dataset.editProject)); }
  const projectCard = event.target.closest("[data-project]");
  if (projectCard) { projectFilter = projectCard.dataset.project; location.hash = "investments"; return; }
  const projectLink = event.target.closest("[data-project-link]");
  if (projectLink) projectFilter = projectLink.dataset.projectLink;
  const row = event.target.closest("[data-id]");
  if (row) return openEditor("investment", state.investments.find(item => item.id === row.dataset.id));
  const itemCard = event.target.closest("[data-item-id]");
  if (itemCard) return openEditor("item", state.items.find(item => item.id === itemCard.dataset.itemId));
  const budgetRow = event.target.closest("[data-budget-id]");
  if (budgetRow) return openEditor("budget", state.budgets.find(item => item.id === budgetRow.dataset.budgetId));
  const userRow = event.target.closest("[data-user-id]");
  if (userRow && currentUser.role === "admin") return openEditor("user", managedUsers.find(user => user.id === userRow.dataset.userId));
  const accountCard = event.target.closest("[data-account-id]");
  if (accountCard) return openEditor("account", state.accounts.find(account => account.id === accountCard.dataset.accountId));
  const bookingRow = event.target.closest("[data-booking-id]");
  if (bookingRow) return openEditor("booking", state.bookings.find(booking => booking.id === bookingRow.dataset.bookingId));
  const offerRow = event.target.closest("[data-offer-id]");
  if (offerRow) return openEditor("offer", state.offers.find(offer => offer.id === offerRow.dataset.offerId));
  const todoRow = event.target.closest("[data-todo-id]");
  if (todoRow) { todoContext = null; return openEditor("todo", state.todos.find(todo => todo.id === todoRow.dataset.todoId)); }
}

function handleAppChange(event) {
  if (event.target.id === "project-filter") { projectFilter = event.target.value; renderInvestments(); }
  if (event.target.id === "item-project-filter") { itemProjectFilter = event.target.value; renderItems(); }
}

function field(name, label, value = "", type = "text", extra = "", full = false) {
  if (type === "textarea") return `<div class="field ${full ? "full" : ""}"><label for="${name}">${label}</label><textarea id="${name}" name="${name}" ${extra}>${escapeHtml(value)}</textarea></div>`;
  return `<div class="field ${full ? "full" : ""}"><label for="${name}">${label}</label><input id="${name}" name="${name}" type="${type}" value="${escapeHtml(value)}" ${extra}></div>`;
}

function selectField(name, label, value, options, full = false) {
  return `<div class="field ${full ? "full" : ""}"><label for="${name}">${label}</label><select id="${name}" name="${name}">${options.map(([key, text]) => `<option value="${escapeHtml(key)}" ${key === value ? "selected" : ""}>${escapeHtml(text)}</option>`).join("")}</select></div>`;
}

function openEditor(kind, item = null) {
  editing = { kind, id: item?.id || null, paidDocumentTotal: paidDocumentTotal(item?.documents || []) };
  pendingUploads = new Set();
  removedUploads = new Set();
  editorInitialFiles = new Set(collectStoredFileUrls(item));
  editorCommitted = false;
  const record = item || {};
  document.querySelector("#dialog-kicker").textContent = t(item ? "dialog.edit" : "dialog.new");
  document.querySelector("#dialog-title").textContent = editorTitle(kind, item);
  if (kind === "user") fields.innerHTML = userFields(record);
  if (kind === "account") fields.innerHTML = accountFields(record);
  if (kind === "booking") fields.innerHTML = bookingFields(record);
  if (kind === "offer") fields.innerHTML = offerFields(record);
  if (kind === "todo") fields.innerHTML = todoFields(record);
  if (kind === "project") fields.innerHTML = projectFields(record);
  if (kind === "item") fields.innerHTML = itemFields(record);
  if (kind === "budget") fields.innerHTML = budgetFields(record);
  if (kind === "investment") fields.innerHTML = investmentFields(record);
  if (item && kind !== "user") fields.insertAdjacentHTML("beforeend", `<div class="field full"><button type="button" class="secondary-button danger-button" data-delete>${t("dialog.delete")}</button></div>`);
  fields.querySelector("[data-delete]")?.addEventListener("click", deleteEditing);
  fields.querySelector("[data-add-document]")?.addEventListener("click", addDocumentRow);
  fields.querySelector("[data-add-appointment]")?.addEventListener("click", addAppointmentRow);
  fields.querySelector("[data-add-deposit-plan]")?.addEventListener("click", addDepositPlanRow);
  fields.querySelector("[data-add-account-rule]")?.addEventListener("click", addAccountRuleRow);
  fields.querySelectorAll("[data-remove-document]").forEach(button => button.addEventListener("click", removeDocumentRow));
  fields.querySelectorAll("[data-remove-appointment]").forEach(button => button.addEventListener("click", removeAppointmentRow));
  fields.querySelectorAll("[data-remove-deposit-plan]").forEach(button => button.addEventListener("click", removeDepositPlanRow));
  fields.querySelectorAll("[data-remove-account-rule]").forEach(button => button.addEventListener("click", removeAccountRuleRow));
  fields.querySelectorAll("[data-file-input]").forEach(input => input.addEventListener("change", uploadSelectedFile));
  fields.querySelectorAll("[data-remove-file]").forEach(button => button.addEventListener("click", removeFileRow));
  fields.querySelectorAll("[data-document-row] input, [data-document-row] select").forEach(input => input.addEventListener("change", handleDocumentChange));
  if (kind === "item") fields.querySelector("#projectId")?.addEventListener("change", event => updateInvestmentOptions(event.target.value));
  dialog.showModal();
  fields.querySelector("input, select")?.focus();
}

function editorTitle(kind, item) {
  const defaults = { user: t("users.new"), account: t("accounts.new"), booking: t("accounts.booking"), offer: t("offers.new"), todo: t("todos.new"), project: t("editor.project"), item: t("editor.item"), budget: t("editor.budget"), investment: t("editor.investment") };
  return item?.displayName || item?.name || item?.description || defaults[kind];
}

function userFields(user = {}) {
  const projectChecks = state.projects.map(project => `<label class="permission-check"><input type="checkbox" name="projectIds" value="${project.id}" ${(user.projectIds || []).includes(project.id) ? "checked" : ""}> <span><strong>${escapeHtml(project.name)}</strong><small>${escapeHtml(translateDataLabel(project.type))}</small></span></label>`).join("");
  return field("username", t("auth.username"), user.username, "text", user.id ? "disabled" : "required", true) +
    field("displayName", t("users.displayName"), user.displayName, "text", "required", true) +
    selectField("role", t("users.role"), user.role || "viewer", [["admin", t("role.admin")], ["editor", t("role.editor")], ["viewer", t("role.viewer")]]) +
    field("password", t("auth.newPassword"), "", "password", `${user.id ? `placeholder="${t("users.passwordHint")}"` : "required"} minlength="8" autocomplete="new-password"`) +
    field("confirmPassword", t("auth.confirmPassword"), "", "password", `${user.id ? `placeholder="${t("users.passwordHint")}"` : "required"} minlength="8" autocomplete="new-password"`) +
    `<div class="field full"><label>${t("users.projects")}</label><div class="permission-grid">${projectChecks}</div></div>` +
    `<div class="field full"><label class="toggle-field"><input type="checkbox" name="active" ${user.active !== false ? "checked" : ""}> ${t("users.active")}</label></div>`;
}

function ownerFields(name, selectedIds = [], label = t("accounts.owners")) {
  const checks = userOptions.map(user => `<label class="permission-check"><input type="checkbox" name="${name}" value="${user.id}" ${selectedIds.includes(user.id) ? "checked" : ""}> <span><strong>${escapeHtml(user.displayName)}</strong><small>${escapeHtml(user.username)}</small></span></label>`).join("");
  return `<div class="field full"><label>${label}</label><div class="permission-grid">${checks}</div></div>`;
}

function accountFields(account = {}) {
  const projects = state.projects.map(project => [project.id, project.name]);
  return field("name", t("field.name"), account.name, "text", "required", true) +
    selectField("projectId", t("field.project"), account.projectId || state.projects[0]?.id, projects) +
    field("openingBalance", t("accounts.opening"), account.openingBalance || "", "number", 'step="0.01"') +
    ownerFields("ownerIds", account.ownerIds || []) + accountRuleFields(account.recurringRules || []);
}

function bookingFields(booking = {}) {
  const accounts = state.accounts.map(account => [account.id, `${projectName(account.projectId)} · ${account.name}`]);
  return selectField("accountId", t("accounts.kicker"), booking.accountId || state.accounts[0]?.id, accounts, true) +
    selectField("type", t("field.type"), booking.type || "deposit", [["deposit", t("accounts.deposit")], ["withdrawal", t("accounts.withdrawal")]]) +
    field("amount", t("documents.amount"), booking.amount || "", "number", 'min="0" step="0.01" required') +
    field("date", t("documents.date"), booking.date || localDateValue(new Date()), "date", "required") +
    field("description", t("accounts.description"), booking.description, "text", "required") +
    `<div class="field full"><label for="invoiceId">${t("accounts.invoice")}</label><select id="invoiceId" name="invoiceId"><option value="">${t("accounts.noInvoice")}</option>${invoiceOptions(booking.invoiceId)}</select></div>`;
}

function accountRuleFields(rules) {
  return `<section class="document-section"><div class="document-head"><div><span class="section-kicker">${t("accounts.rules")}</span><h3>${t("accounts.rules")}</h3></div></div><div class="deposit-plan-list" data-account-rule-list>${rules.map(accountRuleRow).join("")}</div><button type="button" class="secondary-button" data-add-account-rule>＋ ${t("accounts.addRule")}</button></section>`;
}

function accountRuleRow(rule = {}) {
  const ruleId = rule.id || id("rule");
  const frequencies = [["monthly", "budgets.monthly"], ["quarterly", "budgets.quarterly"], ["yearly", "budgets.yearly"]].map(([value, key]) => `<option value="${value}" ${rule.frequency === value ? "selected" : ""}>${t(key)}</option>`).join("");
  return `<div class="account-rule-row" data-account-rule-row data-account-rule-id="${ruleId}"><select data-rule-type><option value="deposit" ${rule.type !== "withdrawal" ? "selected" : ""}>${t("accounts.deposit")}</option><option value="withdrawal" ${rule.type === "withdrawal" ? "selected" : ""}>${t("accounts.withdrawal")}</option></select><input data-rule-description value="${escapeHtml(rule.description || "")}" placeholder="${t("accounts.description")}"><input data-rule-amount type="number" min="0" step="0.01" value="${escapeHtml(rule.amount || "")}" placeholder="${t("documents.amount")}"><select data-rule-frequency>${frequencies}</select><input data-rule-start type="date" value="${escapeHtml(rule.startDate || "")}"><input data-rule-end type="date" value="${escapeHtml(rule.endDate || "")}"><button type="button" class="icon-button remove-document" data-remove-account-rule>×</button></div>`;
}

function addAccountRuleRow() {
  const list = fields.querySelector("[data-account-rule-list]");
  list.insertAdjacentHTML("beforeend", accountRuleRow({ frequency: "monthly", startDate: localDateValue(new Date()), active: true }));
  list.lastElementChild.querySelector("[data-remove-account-rule]").addEventListener("click", removeAccountRuleRow);
}

function removeAccountRuleRow(event) { event.currentTarget.closest("[data-account-rule-row]").remove(); }

function collectAccountRules() {
  return [...fields.querySelectorAll("[data-account-rule-row]")].map(row => ({ id: row.dataset.accountRuleId, type: row.querySelector("[data-rule-type]").value, description: row.querySelector("[data-rule-description]").value.trim(), amount: Number(row.querySelector("[data-rule-amount]").value || 0), frequency: row.querySelector("[data-rule-frequency]").value, startDate: row.querySelector("[data-rule-start]").value, endDate: row.querySelector("[data-rule-end]").value, active: true })).filter(rule => rule.amount && rule.startDate);
}

function offerFields(offer = {}) {
  const projects = state.projects.map(project => [project.id, project.name]);
  const investments = state.investments.map(investment => [investment.id, investment.name]);
  const items = state.items.map(item => [item.id, item.name]);
  const invoiceChecks = state.investments.flatMap(investment => (investment.documents || []).filter(document => document.type === "invoice").map(document => `<label class="permission-check"><input type="checkbox" name="invoiceIds" value="${document.id}" ${(offer.invoiceIds || []).includes(document.id) ? "checked" : ""}><span><strong>${escapeHtml(document.reference || preciseMoney(document.amount))}</strong><small>${escapeHtml(investment.name)}</small></span></label>`)).join("");
  return field("title", t("offers.new"), offer.title, "text", "required", true) + field("vendor", t("offers.vendor"), offer.vendor) +
    selectField("projectId", t("field.project"), offer.projectId || state.projects[0]?.id, projects) +
    selectField("investmentId", t("field.investment"), offer.investmentId || "", [["", t("items.noInvestment")], ...investments]) +
    selectField("itemId", t("editor.item"), offer.itemId || "", [["", "–"], ...items]) +
    field("amount", t("documents.amount"), offer.amount || "", "number", 'min="0" step="0.01"') +
    field("date", t("documents.date"), offer.date, "date") + field("validUntil", t("offers.validUntil"), offer.validUntil, "date") +
    selectField("status", t("offers.status"), offer.status || "open", [["open", t("offers.open")], ["accepted", t("offers.accepted")], ["rejected", t("offers.rejected")]]) +
    field("notes", t("field.notes"), offer.notes, "textarea", "", true) + fileSection(offer.files || []) +
    `<div class="field full"><label>${t("offers.invoices")}</label><div class="permission-grid">${invoiceChecks || "–"}</div></div>`;
}

function todoFields(todo = {}) {
  const context = todo.id ? todo : { ...todo, ...(todoContext || {}) };
  const projects = state.projects.map(project => [project.id, project.name]);
  const sourceOptions = [["", "–"], ...state.investments.map(entry => [`investment:${entry.id}`, `↗ ${entry.name}`]), ...state.items.map(entry => [`item:${entry.id}`, `▣ ${entry.name}`]), ...state.offers.map(entry => [`offer:${entry.id}`, `⌁ ${entry.title}`])];
  const sourceValue = context.sourceType && context.sourceId ? `${context.sourceType}:${context.sourceId}` : "";
  return field("title", t("todos.new"), context.title, "text", "required", true) +
    selectField("projectId", t("field.project"), context.projectId || state.projects[0]?.id, projects) +
    selectField("source", t("todos.source"), sourceValue, sourceOptions) +
    field("dueDate", t("todos.due"), context.dueDate, "date") +
    selectField("priority", t("field.priority"), String(context.priority || 2), [["1", t("todos.priorityHigh")], ["2", t("todos.priorityMedium")], ["3", t("todos.priorityLow")]]) +
    selectField("recurrence", t("appointments.recurrence"), context.recurrence || "none", [["none", t("appointments.once")], ["monthly", t("appointments.monthly")], ["quarterly", t("appointments.quarterly")], ["yearly", t("appointments.yearly")]]) +
    field("notes", t("field.notes"), context.notes, "textarea", "", true) + ownerFields("assigneeIds", context.assigneeIds || [], t("todos.assignees"));
}

function completeTodoEntry(todoId) {
  const todo = state.todos.find(entry => entry.id === todoId);
  if (!todo) return;
  if (todo.recurrence && todo.recurrence !== "none" && todo.dueDate) todo.dueDate = addMonths(todo.dueDate, { monthly: 1, quarterly: 3, yearly: 12 }[todo.recurrence]);
  else todo.status = "done";
  todo.completedAt = new Date().toISOString();
  persist("toast.updated");
}

function itemFields(item = {}) {
  const filteredInvestment = state.investments.find(investment => investment.id === itemInvestmentFilter);
  const projectId = item.projectId || filteredInvestment?.projectId || state.projects[0]?.id || "";
  const projects = state.projects.map(project => [project.id, project.name]);
  return field("name", t("field.name"), item.name, "text", "required", true) +
    selectField("type", t("field.type"), item.type || "technical", [["technical", t("itemType.technical")], ["appliance", t("itemType.appliance")], ["vehicle", t("itemType.vehicle")], ["furniture", t("itemType.furniture")], ["other", t("itemType.other")]]) +
    selectField("projectId", t("field.project"), projectId, projects) +
    investmentSelectField(projectId, item.investmentId || itemInvestmentFilter) +
    field("manufacturer", t("field.manufacturer"), item.manufacturer) +
    field("model", t("field.model"), item.model) +
    field("serialNumber", t("field.serialNumber"), item.serialNumber) +
    field("location", t("field.location"), item.location) +
    field("purchaseDate", t("field.purchaseDate"), item.purchaseDate, "date") +
    field("warrantyUntil", t("field.warrantyUntil"), item.warrantyUntil, "date") +
    field("usageValue", t("items.usageValue"), item.usageValue || "", "number", 'min="0" step="0.01"') +
    field("usageUnit", t("items.usageUnit"), item.usageUnit || "km") +
    field("notes", t("field.notes"), item.notes, "textarea", "", true) +
    ownerFields("ownerIds", item.ownerIds || [], t("items.owners")) +
    fileSection(item.files || []) +
    documentFields(item.documents || []) +
    appointmentFields(item.appointments || []);
}

function investmentSelectField(projectId, selectedInvestmentId = "") {
  const options = state.investments.filter(investment => investment.projectId === projectId).map(investment => `<option value="${investment.id}" ${investment.id === selectedInvestmentId ? "selected" : ""}>${escapeHtml(investment.name)}</option>`).join("");
  return `<div class="field"><label for="investmentId">${t("field.investment")}</label><select id="investmentId" name="investmentId"><option value="">${t("items.noInvestment")}</option>${options}</select></div>`;
}

function updateInvestmentOptions(projectId) {
  const select = fields.querySelector("#investmentId");
  if (!select) return;
  select.innerHTML = `<option value="">${t("items.noInvestment")}</option>${state.investments.filter(investment => investment.projectId === projectId).map(investment => `<option value="${investment.id}">${escapeHtml(investment.name)}</option>`).join("")}`;
}

function appointmentFields(appointments) {
  return `<section class="document-section appointment-editor"><div class="document-head"><div><span class="section-kicker">${t("appointments.kicker")}</span><h3>${t("appointments.title")}</h3></div></div><div class="appointment-edit-list" data-appointment-list>${appointments.filter(appointment => !appointment.completed).map(appointmentRow).join("")}</div><button type="button" class="secondary-button" data-add-appointment>＋ ${t("appointments.add")}</button></section>`;
}

function appointmentRow(appointment = {}) {
  const appointmentId = appointment.id || id("appointment");
  const recurrenceOptions = [["none", "appointments.once"], ["monthly", "appointments.monthly"], ["quarterly", "appointments.quarterly"], ["half-yearly", "appointments.halfYearly"], ["yearly", "appointments.yearly"]].map(([value, key]) => `<option value="${value}" ${appointment.recurrence === value ? "selected" : ""}>${t(key)}</option>`).join("");
  return `<div class="appointment-edit-row" data-appointment-row data-appointment-id="${appointmentId}"><input data-appointment-title value="${escapeHtml(appointment.title || "")}" placeholder="${t("appointments.name")}" aria-label="${t("appointments.name")}"><input data-appointment-date type="date" value="${escapeHtml(appointment.date || "")}" aria-label="${t("appointments.date")}"><select data-appointment-recurrence aria-label="${t("appointments.recurrence")}">${recurrenceOptions}</select><button type="button" class="icon-button remove-document" data-remove-appointment aria-label="${t("appointments.remove")}">×</button></div>`;
}

function addAppointmentRow() {
  const list = fields.querySelector("[data-appointment-list]");
  list.insertAdjacentHTML("beforeend", appointmentRow({ recurrence: "none" }));
  const row = list.lastElementChild;
  row.querySelector("[data-remove-appointment]").addEventListener("click", removeAppointmentRow);
  row.querySelector("input")?.focus();
}

function removeAppointmentRow(event) {
  event.currentTarget.closest("[data-appointment-row]").remove();
}

function collectAppointments(existingAppointments = []) {
  const completed = existingAppointments.filter(appointment => appointment.completed);
  const active = [...fields.querySelectorAll("[data-appointment-row]")].map(row => ({
    id: row.dataset.appointmentId,
    title: row.querySelector("[data-appointment-title]").value.trim(),
    date: row.querySelector("[data-appointment-date]").value,
    recurrence: row.querySelector("[data-appointment-recurrence]").value,
    completed: false,
  })).filter(appointment => appointment.title && appointment.date);
  return [...completed, ...active];
}

function completeItemAppointment(itemId, appointmentId) {
  const item = state.items.find(entry => entry.id === itemId);
  const appointment = item?.appointments?.find(entry => entry.id === appointmentId);
  if (!appointment) return;
  appointment.lastCompletedAt = new Date().toISOString();
  if (!appointment.recurrence || appointment.recurrence === "none") appointment.completed = true;
  else appointment.date = addMonths(appointment.date, { monthly: 1, quarterly: 3, "half-yearly": 6, yearly: 12 }[appointment.recurrence]);
  persist("toast.appointmentCompleted");
}

function addMonths(dateValue, monthCount) {
  const [year, month, day] = dateValue.split("-").map(Number);
  const target = new Date(year, month - 1 + monthCount, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, "0")}-${String(Math.min(day, lastDay)).padStart(2, "0")}`;
}

function localDateValue(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function projectFields(item = {}) {
  return field("name", t("field.name"), item.name, "text", "required", true) +
    selectField("type", t("field.type"), item.type || "Haus", [["Haus", t("type.house")], ["Auto", t("type.car")], ["Immobilie", t("type.property")], ["Einrichtung", t("type.interior")], ["Projekt", t("type.project")]]) +
    field("color", t("field.color"), item.color || COLORS[state.projects.length % COLORS.length], "color") +
    field("description", t("field.description"), item.description, "textarea", "", true) + ownerFields("ownerIds", item.ownerIds || [], t("items.owners"));
}

function budgetFields(item = {}) {
  const projects = state.projects.map(project => [project.id, project.name]);
  return field("name", t("field.budgetSource"), item.name, "text", "required", true) +
    selectField("projectId", t("field.project"), item.projectId || state.projects[0]?.id, projects) +
    field("amount", t("field.availableAmount"), item.amount || "", "number", 'min="0" step="0.01" required') +
    field("note", t("field.note"), item.note, "textarea", "", true) +
    depositPlanFields(item.depositPlans || []);
}

function depositPlanFields(plans) {
  return `<section class="document-section deposit-section"><div class="document-head"><div><span class="section-kicker">${t("budgets.deposits")}</span><h3>${t("budgets.deposits")}</h3></div></div><div class="deposit-plan-list" data-deposit-plan-list>${plans.map(depositPlanRow).join("")}</div><button type="button" class="secondary-button" data-add-deposit-plan>＋ ${t("budgets.addDeposit")}</button></section>`;
}

function depositPlanRow(plan = {}) {
  const planId = plan.id || id("deposit");
  const options = [["monthly", "budgets.monthly"], ["quarterly", "budgets.quarterly"], ["yearly", "budgets.yearly"]].map(([value, key]) => `<option value="${value}" ${plan.frequency === value ? "selected" : ""}>${t(key)}</option>`).join("");
  return `<div class="deposit-plan-row" data-deposit-plan-row data-deposit-plan-id="${planId}"><input data-deposit-amount type="number" min="0" step="0.01" value="${escapeHtml(plan.amount || "")}" placeholder="${t("budgets.depositAmount")}" aria-label="${t("budgets.depositAmount")}"><select data-deposit-frequency aria-label="${t("budgets.frequency")}">${options}</select><input data-deposit-start type="date" value="${escapeHtml(plan.startDate || "")}" aria-label="${t("budgets.startDate")}"><input data-deposit-end type="date" value="${escapeHtml(plan.endDate || "")}" aria-label="${t("budgets.endDate")}"><button type="button" class="icon-button remove-document" data-remove-deposit-plan aria-label="${t("budgets.removeDeposit")}">×</button></div>`;
}

function addDepositPlanRow() {
  const list = fields.querySelector("[data-deposit-plan-list]");
  list.insertAdjacentHTML("beforeend", depositPlanRow({ frequency: "monthly", startDate: localDateValue(new Date()) }));
  list.lastElementChild.querySelector("[data-remove-deposit-plan]").addEventListener("click", removeDepositPlanRow);
}

function removeDepositPlanRow(event) {
  event.currentTarget.closest("[data-deposit-plan-row]").remove();
}

function collectDepositPlans() {
  return [...fields.querySelectorAll("[data-deposit-plan-row]")].map(row => ({
    id: row.dataset.depositPlanId,
    amount: Number(row.querySelector("[data-deposit-amount]").value || 0),
    frequency: row.querySelector("[data-deposit-frequency]").value,
    startDate: row.querySelector("[data-deposit-start]").value,
    endDate: row.querySelector("[data-deposit-end]").value,
  })).filter(plan => plan.amount && plan.startDate);
}

function investmentFields(item = {}) {
  const projects = state.projects.map(project => [project.id, project.name]);
  return field("name", t("field.designation"), item.name, "text", "required", true) +
    selectField("projectId", t("field.project"), item.projectId || state.projects[0]?.id, projects) +
    selectField("status", t("field.status"), item.status || "planned", Object.entries(STATUS).map(([key, value]) => [key, t(value.key)])) +
    field("category", t("field.category"), item.category || t("category.general"), "text", "required") +
    field("priority", t("field.priority"), item.priority || "", "number", 'min="1" max="99"') +
    field("plannedAmount", t("field.plannedAmount"), item.plannedAmount || "", "number", 'min="0" step="0.01"') +
    field("actualAmount", t("field.actualAmount"), item.actualAmount || "", "number", 'min="0" step="0.01"') +
    field("notes", t("field.notes"), item.notes, "textarea", "", true) +
    documentFields(item.documents || []);
}

function documentFields(documents) {
  return `<section class="document-section">
    <div class="document-head"><div><span class="section-kicker">${t("documents.kicker")}</span><h3>${t("documents.title")}</h3></div><strong data-document-total>${t("documents.total", { amount: preciseMoney(paidDocumentTotal(documents)) })}</strong></div>
    <div class="document-list" data-document-list>${documents.map(documentRow).join("")}</div>
    <button type="button" class="secondary-button" data-add-document>＋ ${t("documents.add")}</button>
  </section>`;
}

function documentRow(document = {}) {
  const documentId = document.id || id("document");
  const isPaid = document.type === "payment" || document.paid;
  return `<div class="document-row" data-document-row data-document-id="${escapeHtml(documentId)}">
    <select data-document-type aria-label="${t("documents.type")}"><option value="invoice" ${document.type !== "payment" ? "selected" : ""}>${t("documents.invoice")}</option><option value="payment" ${document.type === "payment" ? "selected" : ""}>${t("documents.payment")}</option></select>
    <input data-document-date type="date" value="${escapeHtml(document.date || "")}" aria-label="${t("documents.date")}">
    <input data-document-reference type="text" value="${escapeHtml(document.reference || "")}" placeholder="${t("documents.referencePlaceholder")}" aria-label="${t("documents.reference")}">
    <input data-document-amount type="number" min="0" step="0.01" value="${escapeHtml(document.amount || "")}" placeholder="${t("documents.amount")}" aria-label="${t("documents.amount")}">
    <select data-document-payment-method aria-label="${t("documents.paymentMethod")}"><option value="bank" ${document.paymentMethod !== "cash" ? "selected" : ""}>${t("documents.bank")}</option><option value="cash" ${document.paymentMethod === "cash" ? "selected" : ""}>${t("documents.cash")}</option></select>
    <label class="paid-check"><input data-document-paid type="checkbox" ${isPaid ? "checked" : ""}> ${t("common.paid")}</label>
    <input data-document-notes type="text" value="${escapeHtml(document.notes || "")}" placeholder="${t("field.note")}" aria-label="${t("documents.note")}">
    <button type="button" class="icon-button remove-document" data-remove-document aria-label="${t("documents.remove")}">×</button>
    <div class="document-attachment" data-document-attachment>${fileArea("invoice", document.files || [], false)}</div>
  </div>`;
}

function fileSection(files = []) {
  return `<section class="document-section file-section"><div class="document-head"><div><span class="section-kicker">${t("files.kicker")}</span><h3>${t("files.title")}</h3></div></div>${fileArea("item", files, true)}</section>`;
}

function fileArea(scope, files = [], showEmpty = true) {
  return `<div class="file-area" data-file-area data-file-scope="${scope}"><div class="file-list">${files.length ? files.map(fileRow).join("") : showEmpty ? `<span class="file-empty">${t("files.empty")}</span>` : ""}</div><label class="file-upload-button"><span>↑ ${t("files.add")}</span><input type="file" data-file-input accept=".pdf,.jpg,.jpeg,.png,.webp,.txt,.doc,.docx,application/pdf,image/jpeg,image/png,image/webp,text/plain,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></label></div>`;
}

function fileRow(file) {
  return `<div class="file-row" data-file-id="${escapeHtml(file.id)}" data-file-url="${escapeHtml(file.url)}" data-file-type="${escapeHtml(file.type)}" data-file-size="${Number(file.size || 0)}"><span class="file-icon">${file.type === "application/pdf" ? "PDF" : "DOC"}</span><a href="${escapeHtml(file.url)}" target="_blank" rel="noopener" title="${t("files.open")}">${escapeHtml(file.name)}</a><small>${formatFileSize(file.size || 0)}</small><button type="button" class="icon-button" data-remove-file aria-label="${t("files.remove")}">×</button></div>`;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function addDocumentRow() {
  const list = fields.querySelector("[data-document-list]");
  list.insertAdjacentHTML("beforeend", documentRow({ type: "invoice" }));
  const row = list.lastElementChild;
  row.querySelector("[data-remove-document]").addEventListener("click", removeDocumentRow);
  row.querySelector("[data-file-input]").addEventListener("change", uploadSelectedFile);
  row.querySelectorAll("input, select").forEach(input => input.addEventListener("change", handleDocumentChange));
  row.querySelector("input")?.focus();
  updateDocumentTotal();
}

function removeDocumentRow(event) {
  const row = event.currentTarget.closest("[data-document-row]");
  row.querySelectorAll("[data-file-url]").forEach(fileRowElement => removedUploads.add(fileRowElement.dataset.fileUrl));
  row.remove();
  updateDocumentTotal();
}

async function uploadSelectedFile(event) {
  const input = event.currentTarget;
  const file = input.files?.[0];
  if (!file) return;
  if (file.size > 20_000_000) { toast(t("files.tooLarge")); input.value = ""; return; }
  const area = input.closest("[data-file-area]");
  const label = input.closest(".file-upload-button");
  const labelText = label.querySelector("span");
  const originalText = labelText.textContent;
  input.disabled = true;
  labelText.textContent = t("files.uploading");
  try {
    const response = await fetch("api/uploads", { method: "POST", headers: { "Content-Type": file.type || "application/octet-stream", "X-File-Name": encodeURIComponent(file.name) }, body: file });
    if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || t("files.uploadFailed"));
    const uploaded = await response.json();
    pendingUploads.add(uploaded.url);
    const list = area.querySelector(".file-list");
    list.querySelector(".file-empty")?.remove();
    list.insertAdjacentHTML("beforeend", fileRow(uploaded));
    list.lastElementChild.querySelector("[data-remove-file]").addEventListener("click", removeFileRow);
  } catch (error) {
    toast(error.message || t("files.uploadFailed"));
  } finally {
    input.value = "";
    input.disabled = false;
    labelText.textContent = originalText;
  }
}

function removeFileRow(event) {
  const row = event.currentTarget.closest("[data-file-url]");
  removedUploads.add(row.dataset.fileUrl);
  row.remove();
}

function collectFiles(container) {
  return [...container.querySelectorAll("[data-file-url]")].map(row => ({
    id: row.dataset.fileId,
    url: row.dataset.fileUrl,
    name: row.querySelector("a").textContent,
    type: row.dataset.fileType,
    size: Number(row.dataset.fileSize || 0),
  }));
}

function collectStoredFileUrls(item) {
  if (!item) return [];
  return [...(item.files || []).map(file => file.url), ...(item.documents || []).flatMap(document => (document.files || []).map(file => file.url))];
}

async function deleteUpload(url) {
  if (!url?.startsWith("/api/uploads/")) return;
  await fetch(url, { method: "DELETE" }).catch(() => {});
}

function cleanupAbandonedUploads() {
  if (!editorCommitted) pendingUploads.forEach(deleteUpload);
  pendingUploads.clear();
  removedUploads.clear();
  editorInitialFiles.clear();
}

function handleDocumentChange(event) {
  if (event.target.matches("[data-document-type]") && event.target.value === "payment") {
    event.target.closest("[data-document-row]").querySelector("[data-document-paid]").checked = true;
  }
  updateDocumentTotal();
}

function collectDocuments() {
  return [...fields.querySelectorAll("[data-document-row]")].map(row => {
    const type = row.querySelector("[data-document-type]").value;
    return {
      id: row.dataset.documentId,
      type,
      date: row.querySelector("[data-document-date]").value,
      reference: row.querySelector("[data-document-reference]").value.trim(),
      amount: Number(row.querySelector("[data-document-amount]").value || 0),
      paymentMethod: row.querySelector("[data-document-payment-method]").value,
      paid: type === "payment" || row.querySelector("[data-document-paid]").checked,
      notes: row.querySelector("[data-document-notes]").value.trim(),
      files: collectFiles(row.querySelector("[data-document-attachment]")),
    };
  }).filter(document => document.amount || document.date || document.reference || document.notes || document.files.length);
}

function paidDocumentTotal(documents) {
  return documents.reduce((sum, document) => sum + (document.paid || document.type === "payment" ? Number(document.amount || 0) : 0), 0);
}

function updateDocumentTotal() {
  const total = fields.querySelector("[data-document-total]");
  if (total) total.textContent = t("documents.total", { amount: preciseMoney(paidDocumentTotal(collectDocuments())) });
}

async function saveEditor(event) {
  event.preventDefault();
  if (editing.kind === "user") { await saveUser(); return; }
  const values = Object.fromEntries(new FormData(form));
  if (!form.reportValidity()) return;
  const collection = collectionForKind(editing.kind);
  const existing = collection.find(item => item.id === editing.id);
  const record = existing || { id: id(editing.kind), createdAt: new Date().toISOString() };
  Object.assign(record, values);
  if (editing.kind === "project") {
    record.color ||= COLORS[state.projects.length % COLORS.length];
    record.ownerIds = new FormData(form).getAll("ownerIds");
  }
  if (editing.kind === "account") {
    record.openingBalance = Number(values.openingBalance || 0);
    record.ownerIds = new FormData(form).getAll("ownerIds");
    record.recurringRules = collectAccountRules();
  }
  if (editing.kind === "booking") {
    const account = state.accounts.find(entry => entry.id === values.accountId);
    record.projectId = account?.projectId;
    record.amount = Number(values.amount || 0);
    record.invoiceId = values.invoiceId || null;
  }
  if (editing.kind === "offer") {
    const formData = new FormData(form);
    record.amount = Number(values.amount || 0);
    record.investmentId = values.investmentId || null;
    record.itemId = values.itemId || null;
    record.invoiceIds = formData.getAll("invoiceIds");
    record.files = collectFiles(fields.querySelector(".file-section"));
  }
  if (editing.kind === "todo") {
    const formData = new FormData(form);
    const [sourceType, sourceId] = String(values.source || ":").split(":");
    record.sourceType = sourceType || null;
    record.sourceId = sourceId || null;
    record.priority = Number(values.priority || 2);
    record.assigneeIds = formData.getAll("assigneeIds");
    record.status ||= "open";
    todoContext = null;
  }
  if (editing.kind === "budget") {
    record.amount = Number(values.amount || 0);
    record.depositPlans = collectDepositPlans();
  }
  if (editing.kind === "item") {
    record.appointments = collectAppointments(existing?.appointments || []);
    record.files = collectFiles(fields.querySelector(".file-section"));
    record.documents = collectDocuments();
    record.ownerIds = new FormData(form).getAll("ownerIds");
    record.usageValue = Number(values.usageValue || 0);
  }
  if (editing.kind === "investment") {
    record.plannedAmount = Number(values.plannedAmount || 0);
    record.documents = collectDocuments();
    record.actualAmount = Number(values.actualAmount || 0) + paidDocumentTotal(record.documents) - editing.paidDocumentTotal;
    record.priority = values.priority ? Number(values.priority) : null;
    record.completed = values.status === "completed";
  }
  if (!existing) collection.push(record);
  editorCommitted = true;
  removedUploads.forEach(deleteUpload);
  dialog.close();
  persist(existing ? "toast.updated" : "toast.created");
}

function collectionForKind(kind) {
  return { project: state.projects, item: state.items, budget: state.budgets, investment: state.investments, account: state.accounts, booking: state.bookings, offer: state.offers, todo: state.todos }[kind];
}

async function saveUser() {
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  if (formData.get("password") !== formData.get("confirmPassword")) {
    toast(t("auth.passwordMismatch"));
    fields.querySelector("#confirmPassword").focus();
    return;
  }
  const payload = {
    username: formData.get("username"), displayName: formData.get("displayName"),
    password: formData.get("password"), role: formData.get("role"),
    projectIds: formData.getAll("projectIds"), active: formData.has("active"),
  };
  const response = await fetch(editing.id ? `api/users/${editing.id}` : "api/users", {
    method: editing.id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    toast(error.error || t("users.error"));
    return;
  }
  editorCommitted = true;
  dialog.close();
  toast(t("users.saved"));
  await renderUsers();
}

function deleteEditing() {
  const collection = collectionForKind(editing.kind);
  if (editing.kind === "project" && (state.investments.some(item => item.projectId === editing.id) || state.items.some(item => item.projectId === editing.id))) return toast(t("error.projectHasInvestments"));
  if (editing.kind === "account" && state.bookings.some(booking => booking.accountId === editing.id)) return toast(t("accounts.hasBookings"));
  if (!confirm(t("confirm.delete"))) return;
  const record = collection.find(item => item.id === editing.id);
  collectStoredFileUrls(record).forEach(deleteUpload);
  collection.splice(collection.findIndex(item => item.id === editing.id), 1);
  editorCommitted = true;
  dialog.close();
  persist("toast.deleted");
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = Object.assign(document.createElement("a"), { href: URL.createObjectURL(blob), download: `kontur-${language === "de" ? "datensicherung" : "backup"}-${new Date().toISOString().slice(0, 10)}.json` });
  link.click();
  URL.revokeObjectURL(link.href);
  toast(t("toast.backup"));
}

function toast(message) {
  const element = document.createElement("div");
  element.className = "toast";
  element.textContent = message;
  document.querySelector("#toast-region").append(element);
  setTimeout(() => element.remove(), 2800);
}

export function startRuntime() {
  return initialize().catch(error => {
    getApp().innerHTML = `<div class="empty-state">${escapeHtml(t("error.load", { message: error.message }))}</div>`;
  });
}