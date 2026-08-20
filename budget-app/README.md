# Kontur

Progressive Web App zur Verwaltung von Budgets, Projekten, Assets und abgeschlossenen, laufenden oder geplanten Investitionen.

Die Oberfläche unterstützt einen persistenten Hell- und Dunkelmodus. Ohne gespeicherte Auswahl wird beim ersten Start die Systemeinstellung übernommen.

Deutsch und Englisch können über den Sprachschalter in der Seitenleiste gewählt werden. Die Auswahl bleibt im Browser gespeichert; ohne Auswahl wird die Browsersprache verwendet. Frei eingegebene Projektnamen, Kategorien und Notizen werden nicht automatisch übersetzt.

## Start (Cloudflare)

Die App ist jetzt fuer Cloudflare Pages + Functions ausgelegt:

- Frontend/PWA: React (Bundle `app-react.js`) statisch ueber Pages
- API: `functions/api/[[route]].ts`
- Datenbank: Cloudflare D1 (SQLite)
- Dateien: Cloudflare R2

Im Workspace-Verzeichnis:

```powershell
cd budget-app
npm install
```

Lokal mit Pages-Funktionen starten:

```powershell
npm run cf:dev
```

Danach `http://localhost:8788` oeffnen.

## TypeScript-Status

Das Cloudflare-Backend (`functions/`) und das React-Frontend (`src/`) sind im TypeScript-Tooling integriert.

TypeScript-Pruefung starten:

```powershell
cd budget-app
npm run typecheck
```

Hinweis: Die fachliche App-Logik bleibt derzeit in `app.js`, wird aber aus der React-Shell geladen, damit Rollen-, Sync- und Offlineverhalten unveraendert bleiben.

## Cloudflare Deploy

1. D1-Datenbank und R2-Bucket in Cloudflare anlegen.

```powershell
npx wrangler d1 create kontur-db
npx wrangler r2 bucket create kontur-uploads
```

2. `wrangler.toml` anpassen:
	- `database_id` setzen
	- `bucket_name` setzen
	- optional `R2_MAX_STORAGE_BYTES` aendern (Standard: 10 GB)
3. Admin-Passwort als Secret setzen:

```powershell
npx wrangler secret put INITIAL_ADMIN_PASSWORD
```

4. Schema anwenden:

```powershell
npx wrangler d1 execute kontur-db --file migrations/0001_schema.sql
```

5. Pages deployen:

```powershell
npm run cf:deploy
```

Hinweis: Das Backend blockiert Uploads automatisch, wenn das konfigurierte R2-Speicherlimit ueberschritten wuerde.

## Excel-Daten aktualisieren

Der Excel-Import ist optional und nur fuer Seed-Daten noetig. Lege bei Bedarf eine Quelldatei (z. B. `Kostenplanung.xlsx`) im Workspace-Root ab oder gib den Pfad explizit an:

```powershell
python budget-app\scripts\import_excel.py
```

Oder mit explizitem Pfad:

```powershell
python budget-app\scripts\import_excel.py --source c:\Pfad\zur\Kostenplanung.xlsx --target budget-app\data\seed\initial-data.json
```

Der Import erzeugt standardmaessig `data/seed/initial-data.json`. Eine vorhandene `data/seed/user-data.json` wird dadurch bewusst nicht überschrieben.

## Speicherung

Die API speichert alle Aenderungen atomar als JSON-App-Zustand in der D1-Datenbank (`app_state` Tabelle, SQLite).

Zusätzlich hält die PWA eine Offlinekopie im lokalen Browser-Speicher. Ist die API voruebergehend nicht erreichbar, bleibt die App nutzbar; neue Offlineaenderungen werden beim naechsten Bearbeiten mit erreichbarer API wieder gespeichert. Ueber **Datensicherung** kann außerdem jederzeit eine separate JSON-Sicherung heruntergeladen werden.

Bei gleichzeitiger Nutzung auf mehreren Geraeten arbeitet die App mit Revisionspruefung:

- Jede erfolgreiche Speicherung erzeugt eine neue Server-Revision.
- Speichert ein Geraet mit veralteter Revision, liefert die API einen Synchronisationskonflikt statt stiller Ueberschreibung.
- Die App laedt in diesem Fall die aktuelle Serverversion nach und zeigt einen Hinweis an.
- Im laufenden Betrieb wird die Serverversion periodisch abgefragt und bei Aenderungen automatisch uebernommen.

Offline-Aenderungen werden zusaetzlich in einer lokalen Sync-Queue zwischengespeichert. Sobald wieder eine Verbindung besteht, versucht die App automatisch zu synchronisieren (Intervall, Online-Event und beim Zurueckkehren ins Browser-Tab).

Investitionen können strukturierte Rechnungen und Zahlungen mit Datum, Referenz, Betrag, Zahlungsstatus und Notiz enthalten. Bezahlte Belege werden automatisch in die tatsächlichen Kosten der Investition eingerechnet.

Gegenstände wie Haustechnik, Geräte oder Fahrzeuge werden als eigenständige Datensätze verwaltet. Jeder Gegenstand ist mit einem Projekt und optional mit einer Investition verknüpft und kann Hersteller, Modell, Seriennummer, Standort, Kaufdatum und Garantie enthalten. Einmalige sowie monatliche, vierteljährliche, halbjährliche oder jährliche Termine werden direkt am Gegenstand gespeichert. Beim Erledigen wird ein wiederkehrender Termin automatisch auf das nächste Intervall gesetzt.

Verknüpfte Investitionen und Gegenstände sind in beide Richtungen navigierbar: Die Gegenstandskarte öffnet direkt ihre Investition, während die Investitionszeile in eine auf diese Investition gefilterte Gegenstandsansicht führt.

Zu Gegenstaenden koennen Dateien wie Bedienungsanleitungen, Datenblaetter und Garantiedokumente hochgeladen werden. Rechnungs- und Zahlungsbelege unterstuetzen ebenfalls einen Dateianhang. Die Binaerdaten liegen in R2, Metadaten und Berechtigungsinformationen in D1; unterstuetzt werden PDF, JPEG, PNG, WebP, Text und Word bis maximal 20 MB.

Eine vollstaendige Sicherung umfasst deshalb sowohl den Datenbankinhalt (D1) als auch den R2-Bucket. Der JSON-Download in der App enthaelt nur Daten und Dateiverweise, nicht die Binaerdateien selbst.

## Bestehende JSON-Daten in D1 uebernehmen

Bestehende `data/seed/user-data.json` kann als Seed-Migration uebernommen werden:

```powershell
python budget-app\scripts\generate_d1_seed_sql.py --input data/seed/user-data.json --output migrations/0002_seed_data.sql
npx wrangler d1 execute kontur-db --file migrations/0002_seed_data.sql
```

## Benutzer und Rollen

Beim ersten API-Start wird ein Administrator `admin` erzeugt (Passwort aus Secret `INITIAL_ADMIN_PASSWORD`, sonst Fallbackwert fuer lokale Entwicklung). Passwoerter werden mit PBKDF2-SHA256 und individuellem Salt in D1 gespeichert. Rollen:

Das eigene Passwort kann als Administrator unter **Benutzer → Administrator** geändert werden. Das neue Passwort muss mindestens acht Zeichen lang sein und in beiden Passwortfeldern übereinstimmen.

- **Administrator**: alle Projekte sowie Benutzerverwaltung
- **Bearbeiter**: Lesen und Schreiben der freigegebenen Projekte
- **Leser**: ausschließlich Lesen der freigegebenen Projekte

Projektfreigaben werden serverseitig auf Projekte, Budgets, Investitionen, Gegenstände und Uploads angewendet. Budgets sind einem Projekt zugeordnet und können monatliche, vierteljährliche oder jährliche Einzahlungspläne enthalten; die Oberfläche berechnet daraus eine Prognose für die nächsten zwölf Monate.

Der Ordner `data` wird in der Cloudflare-Konfiguration nicht als Laufzeit-Datenquelle genutzt. Benutzer-, Projekt- und Uploaddaten sind ausschließlich ueber die authentifizierten API-Endpunkte erreichbar.

- `data/seed`: optionale Seed- und Migrationsdaten fuer D1
- `data/legacy-local-server`: alte lokale JSON-Dateien aus dem frueheren Python-Server
- `data/uploads`: alter lokaler Upload-Pfad (wird in Cloud nicht genutzt)

## Finanz- und Assetmodell

- Konten besitzen Projektbezug, Anfangsbestand und einen oder mehrere Kontoinhaber.
- Ein- und Auszahlungen bilden ein Buchungsjournal und können mit Rechnungen verknüpft werden.
- Monatliche, vierteljährliche und jährliche Regeln erzeugen fällige Buchungen serverseitig und duplikatfrei.
- Die Liquiditätsprognose simuliert Kontosalden und Regeln chronologisch und zeigt für priorisierte Investitionen den frühesten finanzierbaren Termin.
- Angebote verknüpfen Projekt, Investition, Gegenstand, Dateien und eine oder mehrere Rechnungen.
- Gegenstände und Projekte können mehreren Benutzern zugewiesen werden. Gegenstände unterstützen eigene Rechnungen, Nutzungsstände sowie Lebensdauer-, Monats- und Nutzungskosten.
- Allgemeine ToDos besitzen Projekt, Quelle (Angebot, Investition oder Gegenstand), Fälligkeit, Priorität, Verantwortliche und optionale Wiederholung.

Beim Excel-Import werden Zahlungszeilen mit erkennbarem Betrag automatisch als strukturierte, bereits bezahlte Belege übernommen. Nicht eindeutig erkennbare Zeilen bleiben im Notizfeld erhalten. Für bestehende Daten kann dieselbe Migration einmalig mit Sicherung ausgeführt werden:

```powershell
python budget-app\scripts\migrate_notes_to_documents.py --apply
```