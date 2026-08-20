from __future__ import annotations

import argparse
import hashlib
import hmac
import json
import os
import secrets
import threading
import uuid
from http import HTTPStatus
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


APP_DIRECTORY = Path(__file__).resolve().parent
INITIAL_DATA = APP_DIRECTORY / "data" / "initial-data.json"
USER_DATA = APP_DIRECTORY / "data" / "user-data.json"
USERS_DATA = APP_DIRECTORY / "data" / "users.json"
UPLOAD_DIRECTORY = APP_DIRECTORY / "data" / "uploads"
WRITE_LOCK = threading.RLock()
SESSION_LOCK = threading.Lock()
SESSIONS: dict[str, str] = {}
UPLOAD_OWNERS: dict[str, str] = {}
MAX_UPLOAD_SIZE = 20_000_000
COLLECTIONS = ("projects", "budgets", "investments", "items", "accounts", "bookings", "offers", "todos")
ROLES = {"admin", "editor", "viewer"}
ALLOWED_UPLOAD_TYPES = {
    "application/pdf", "image/jpeg", "image/png", "image/webp", "text/plain",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
}
UPLOAD_EXTENSIONS = {
    "application/pdf": ".pdf", "image/jpeg": ".jpg", "image/png": ".png",
    "image/webp": ".webp", "text/plain": ".txt", "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
}


def read_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path: Path, data: object) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(temporary, path)


def app_data() -> dict:
    source = USER_DATA if USER_DATA.exists() else INITIAL_DATA
    with WRITE_LOCK:
        data = read_json(source)
        changed = normalize_data(data) or materialize_recurring_bookings(data)
        if changed and source == USER_DATA:
            write_json(USER_DATA, data)
        return data


def normalize_data(data: dict) -> bool:
    changed = False
    for collection in COLLECTIONS:
        if collection not in data:
            data[collection] = []
            changed = True
    return changed


def add_months(date_value: str, months: int) -> str:
    from datetime import date
    year, month, day = map(int, date_value.split("-"))
    month_index = month - 1 + months
    target_year, target_month = year + month_index // 12, month_index % 12 + 1
    next_month = date(target_year + (target_month == 12), 1 if target_month == 12 else target_month + 1, 1)
    last_day = (next_month - __import__("datetime").timedelta(days=1)).day
    return date(target_year, target_month, min(day, last_day)).isoformat()


def materialize_recurring_bookings(data: dict) -> bool:
    from datetime import date
    existing_ids = {booking.get("id") for booking in data.get("bookings", [])}
    today = date.today().isoformat()
    changed = False
    for account in data.get("accounts", []):
        for rule in account.get("recurringRules", []):
            if not rule.get("active", True) or not rule.get("startDate") or not rule.get("amount"):
                continue
            interval = {"monthly": 1, "quarterly": 3, "yearly": 12}.get(rule.get("frequency"), 1)
            occurrence = rule["startDate"]
            generated = 0
            while occurrence <= today and (not rule.get("endDate") or occurrence <= rule["endDate"]) and generated < 1000:
                booking_id = f"recurring-{rule['id']}-{occurrence}"
                if booking_id not in existing_ids:
                    data["bookings"].append({
                        "id": booking_id, "projectId": account["projectId"], "accountId": account["id"],
                        "type": rule.get("type", "deposit"), "amount": float(rule["amount"]),
                        "date": occurrence, "description": rule.get("description", ""),
                        "invoiceId": None, "recurringRuleId": rule["id"], "createdAt": f"{occurrence}T00:00:00.000Z",
                    })
                    existing_ids.add(booking_id)
                    changed = True
                occurrence = add_months(occurrence, interval)
                generated += 1
    return changed


def password_hash(password: str, salt_hex: str | None = None) -> tuple[str, str]:
    salt = bytes.fromhex(salt_hex) if salt_hex else secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 300_000)
    return salt.hex(), digest.hex()


def verify_password(password: str, user: dict) -> bool:
    _, digest = password_hash(password, user["salt"])
    return hmac.compare_digest(digest, user["passwordHash"])


def ensure_users() -> str | None:
    if USERS_DATA.exists():
        return None
    password = secrets.token_urlsafe(10)
    salt, digest = password_hash(password)
    write_json(USERS_DATA, {
        "version": 1,
        "users": [{
            "id": f"user-{uuid.uuid4().hex}", "username": "admin", "displayName": "Administrator",
            "role": "admin", "projectIds": [], "active": True, "salt": salt,
            "passwordHash": digest, "mustChangePassword": True,
        }],
    })
    return password


def public_user(user: dict) -> dict:
    return {key: user.get(key) for key in ("id", "username", "displayName", "role", "projectIds", "active", "mustChangePassword")}


def allowed_project_ids(user: dict, data: dict) -> set[str]:
    if user["role"] == "admin":
        return {project["id"] for project in data.get("projects", [])}
    return set(user.get("projectIds", []))


def filter_data(data: dict, user: dict) -> dict:
    allowed = allowed_project_ids(user, data)
    result = {key: value for key, value in data.items() if key not in COLLECTIONS}
    result["projects"] = [entry for entry in data.get("projects", []) if entry["id"] in allowed]
    for collection in COLLECTIONS[1:]:
        result[collection] = [entry for entry in data.get(collection, []) if entry.get("projectId") in allowed]
    return result


def merge_data(existing: dict, incoming: dict, user: dict) -> dict:
    if user["role"] == "admin":
        return incoming
    allowed = allowed_project_ids(user, existing)
    merged = dict(existing)
    merged["projects"] = [entry for entry in existing.get("projects", []) if entry["id"] not in allowed]
    merged["projects"] += [entry for entry in incoming.get("projects", []) if entry.get("id") in allowed]
    for collection in COLLECTIONS[1:]:
        merged[collection] = [entry for entry in existing.get(collection, []) if entry.get("projectId") not in allowed]
        merged[collection] += [entry for entry in incoming.get(collection, []) if entry.get("projectId") in allowed]
    return merged


class KonturRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP_DIRECTORY), **kwargs)

    def do_GET(self) -> None:
        path = urlsplit(self.path).path
        if path == "/data" or path.startswith("/data/"):
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        if path == "/api/auth/me":
            user = self.require_auth()
            if user:
                self.send_json({"user": public_user(user)})
            return
        if path == "/api/users":
            user = self.require_auth({"admin"})
            if user:
                self.send_json({"users": [public_user(entry) for entry in read_json(USERS_DATA)["users"]]})
            return
        if path == "/api/user-options":
            user = self.require_auth()
            if user:
                self.send_json({"users": [public_user(entry) for entry in read_json(USERS_DATA)["users"] if entry.get("active", True)]})
            return
        if path == "/api/data":
            user = self.require_auth()
            if not user:
                return
            self.send_json({"data": filter_data(app_data(), user), "persisted": USER_DATA.exists()})
            return
        if path.startswith("/api/uploads/"):
            user = self.require_auth()
            if user:
                self.send_upload(path.removeprefix("/api/uploads/"), user)
            return
        super().do_GET()

    def do_POST(self) -> None:
        path = urlsplit(self.path).path
        if path == "/api/auth/login":
            self.login()
            return
        if path == "/api/auth/logout":
            self.logout()
            return
        if path == "/api/users":
            user = self.require_auth({"admin"})
            if user:
                self.create_user()
            return
        if path == "/api/uploads":
            user = self.require_auth({"admin", "editor"})
            if user:
                self.create_upload(user)
            return
        self.send_error(HTTPStatus.NOT_FOUND)

    def do_PUT(self) -> None:
        path = urlsplit(self.path).path
        if path == "/api/data":
            user = self.require_auth({"admin", "editor"})
            if user:
                self.save_data(user)
            return
        if path.startswith("/api/users/"):
            user = self.require_auth({"admin"})
            if user:
                self.update_user(path.removeprefix("/api/users/"), user)
            return
        self.send_error(HTTPStatus.NOT_FOUND)

    def do_DELETE(self) -> None:
        path = urlsplit(self.path).path
        if path.startswith("/api/users/"):
            user = self.require_auth({"admin"})
            if user:
                self.delete_user(path.removeprefix("/api/users/"))
            return
        if not path.startswith("/api/uploads/"):
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        user = self.require_auth({"admin", "editor"})
        if not user:
            return
        filename = path.removeprefix("/api/uploads/")
        if not self.can_access_upload(filename, user, allow_pending=True):
            self.send_json({"error": "Kein Zugriff auf diese Datei"}, HTTPStatus.FORBIDDEN)
            return
        target = self.upload_path(filename)
        if target is None or not target.exists():
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        target.unlink()
        UPLOAD_OWNERS.pop(filename, None)
        self.send_json({"deleted": True})

    def delete_user(self, user_id: str) -> None:
        users_data = read_json(USERS_DATA)
        user = next((entry for entry in users_data["users"] if entry["id"] == user_id), None)
        if not user:
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        if str(user.get("role", "")).lower() == "admin" or str(user.get("username", "")).lower() == "admin":
            self.send_json({"error": "Admin-Benutzer kann nicht gelöscht werden"}, HTTPStatus.BAD_REQUEST)
            return
        users_data["users"] = [entry for entry in users_data["users"] if entry["id"] != user_id]
        with WRITE_LOCK:
            write_json(USERS_DATA, users_data)
        with SESSION_LOCK:
            for token, session_user_id in list(SESSIONS.items()):
                if session_user_id == user_id:
                    del SESSIONS[token]
        self.send_json({"deleted": True, "userId": user_id})

    def login(self) -> None:
        try:
            payload = self.read_json_body(20_000)
            username = str(payload.get("username", "")).strip().lower()
            user = next((entry for entry in read_json(USERS_DATA)["users"] if entry["username"].lower() == username), None)
            if not user or not user.get("active", True) or not verify_password(str(payload.get("password", "")), user):
                self.send_json({"error": "Benutzername oder Passwort ist falsch"}, HTTPStatus.UNAUTHORIZED)
                return
            token = secrets.token_urlsafe(32)
            with SESSION_LOCK:
                SESSIONS[token] = user["id"]
            self.send_json({"user": public_user(user)}, headers={"Set-Cookie": f"kontur_session={token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=43200"})
        except (ValueError, json.JSONDecodeError) as error:
            self.send_json({"error": str(error)}, HTTPStatus.BAD_REQUEST)

    def logout(self) -> None:
        token = self.session_token()
        if token:
            with SESSION_LOCK:
                SESSIONS.pop(token, None)
        self.send_json({"loggedOut": True}, headers={"Set-Cookie": "kontur_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"})

    def create_user(self) -> None:
        try:
            payload = self.read_json_body(100_000)
            users_data = read_json(USERS_DATA)
            username = str(payload.get("username", "")).strip()
            if len(username) < 3 or any(entry["username"].lower() == username.lower() for entry in users_data["users"]):
                raise ValueError("Benutzername ist ungültig oder bereits vergeben")
            password = str(payload.get("password", ""))
            if len(password) < 8:
                raise ValueError("Das Passwort muss mindestens 8 Zeichen lang sein")
            role = payload.get("role", "viewer")
            if role not in ROLES:
                raise ValueError("Ungültige Rolle")
            salt, digest = password_hash(password)
            user = {
                "id": f"user-{uuid.uuid4().hex}", "username": username,
                "displayName": str(payload.get("displayName", username)).strip() or username,
                "role": role, "projectIds": list(payload.get("projectIds", [])), "active": True,
                "salt": salt, "passwordHash": digest, "mustChangePassword": False,
            }
            users_data["users"].append(user)
            with WRITE_LOCK:
                write_json(USERS_DATA, users_data)
            self.send_json({"user": public_user(user)}, HTTPStatus.CREATED)
        except (ValueError, json.JSONDecodeError) as error:
            self.send_json({"error": str(error)}, HTTPStatus.BAD_REQUEST)

    def update_user(self, user_id: str, acting_user: dict) -> None:
        try:
            payload = self.read_json_body(100_000)
            users_data = read_json(USERS_DATA)
            user = next((entry for entry in users_data["users"] if entry["id"] == user_id), None)
            if not user:
                self.send_error(HTTPStatus.NOT_FOUND)
                return
            role = payload.get("role", user["role"])
            if role not in ROLES:
                raise ValueError("Ungültige Rolle")
            active = bool(payload.get("active", user.get("active", True)))
            if user_id == acting_user["id"] and (role != "admin" or not active):
                raise ValueError("Die eigene Administratorrolle kann nicht deaktiviert werden")
            user.update({
                "displayName": str(payload.get("displayName", user["displayName"])).strip(),
                "role": role, "projectIds": list(payload.get("projectIds", user.get("projectIds", []))),
                "active": active,
            })
            password = str(payload.get("password", ""))
            if password:
                if len(password) < 8:
                    raise ValueError("Das Passwort muss mindestens 8 Zeichen lang sein")
                user["salt"], user["passwordHash"] = password_hash(password)
                user["mustChangePassword"] = False
            with WRITE_LOCK:
                write_json(USERS_DATA, users_data)
            self.send_json({"user": public_user(user)})
        except (ValueError, json.JSONDecodeError) as error:
            self.send_json({"error": str(error)}, HTTPStatus.BAD_REQUEST)

    def save_data(self, user: dict) -> None:
        try:
            incoming = self.read_json_body(10_000_000)
            self.validate_data(incoming)
            merged = merge_data(app_data(), incoming, user)
            materialize_recurring_bookings(merged)
            with WRITE_LOCK:
                write_json(USER_DATA, merged)
            self.send_json({"saved": True})
        except (ValueError, json.JSONDecodeError) as error:
            self.send_json({"saved": False, "error": str(error)}, HTTPStatus.BAD_REQUEST)

    def create_upload(self, user: dict) -> None:
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
            content_type = self.headers.get("Content-Type", "").split(";", 1)[0].lower()
            original_name = unquote(self.headers.get("X-File-Name", "document"))
            if content_length <= 0 or content_length > MAX_UPLOAD_SIZE:
                raise ValueError("Die Datei ist leer oder größer als 20 MB")
            if content_type not in ALLOWED_UPLOAD_TYPES:
                raise ValueError("Dieser Dateityp wird nicht unterstützt")
            upload_id = uuid.uuid4().hex
            filename = f"{upload_id}{UPLOAD_EXTENSIONS[content_type]}"
            UPLOAD_DIRECTORY.mkdir(parents=True, exist_ok=True)
            (UPLOAD_DIRECTORY / filename).write_bytes(self.rfile.read(content_length))
            UPLOAD_OWNERS[filename] = user["id"]
            self.send_json({"id": upload_id, "filename": filename, "name": original_name[:255], "type": content_type, "size": content_length, "url": f"/api/uploads/{filename}"}, HTTPStatus.CREATED)
        except ValueError as error:
            self.send_json({"error": str(error)}, HTTPStatus.BAD_REQUEST)

    def require_auth(self, roles: set[str] | None = None) -> dict | None:
        user_id = SESSIONS.get(self.session_token() or "")
        user = next((entry for entry in read_json(USERS_DATA)["users"] if entry["id"] == user_id and entry.get("active", True)), None)
        if not user:
            self.send_json({"error": "Anmeldung erforderlich"}, HTTPStatus.UNAUTHORIZED)
            return None
        if roles and user["role"] not in roles:
            self.send_json({"error": "Keine Berechtigung"}, HTTPStatus.FORBIDDEN)
            return None
        return user

    def session_token(self) -> str | None:
        cookie = SimpleCookie(self.headers.get("Cookie", ""))
        return cookie.get("kontur_session").value if cookie.get("kontur_session") else None

    def can_access_upload(self, filename: str, user: dict, allow_pending: bool = False) -> bool:
        if user["role"] == "admin" or (allow_pending and UPLOAD_OWNERS.get(filename) == user["id"]):
            return True
        url = f"/api/uploads/{filename}"
        visible = filter_data(app_data(), user)
        item_urls = [file.get("url") for item in visible.get("items", []) for file in item.get("files", [])]
        item_urls += [file.get("url") for item in visible.get("items", []) for document in item.get("documents", []) for file in document.get("files", [])]
        invoice_urls = [file.get("url") for investment in visible.get("investments", []) for document in investment.get("documents", []) for file in document.get("files", [])]
        offer_urls = [file.get("url") for offer in visible.get("offers", []) for file in offer.get("files", [])]
        return url in item_urls or url in invoice_urls or url in offer_urls

    def send_upload(self, filename: str, user: dict) -> None:
        if not self.can_access_upload(filename, user, allow_pending=True):
            self.send_json({"error": "Kein Zugriff auf diese Datei"}, HTTPStatus.FORBIDDEN)
            return
        target = self.upload_path(filename)
        if target is None or not target.exists():
            self.send_error(HTTPStatus.NOT_FOUND)
            return
        content_type = next((mime for mime, extension in UPLOAD_EXTENSIONS.items() if target.suffix.lower() == extension), "application/octet-stream")
        body = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Content-Disposition", f'inline; filename="{target.name}"')
        self.send_header("Cache-Control", "private, max-age=3600")
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self, maximum: int) -> dict:
        content_length = int(self.headers.get("Content-Length", "0"))
        if content_length <= 0 or content_length > maximum:
            raise ValueError("Ungültige Datengröße")
        payload = json.loads(self.rfile.read(content_length))
        if not isinstance(payload, dict):
            raise ValueError("JSON-Objekt erwartet")
        return payload

    @staticmethod
    def validate_data(data: object) -> None:
        if not isinstance(data, dict):
            raise ValueError("Der App-Zustand muss ein JSON-Objekt sein")
        for key in COLLECTIONS:
            if not isinstance(data.get(key), list):
                raise ValueError(f"'{key}' muss eine Liste sein")

    def send_json(self, payload: object, status: HTTPStatus = HTTPStatus.OK, headers: dict[str, str] | None = None) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        for name, value in (headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    @staticmethod
    def upload_path(filename: str) -> Path | None:
        safe_name = Path(filename).name
        if safe_name != filename or not safe_name:
            return None
        target = (UPLOAD_DIRECTORY / safe_name).resolve()
        return target if target.parent == UPLOAD_DIRECTORY.resolve() else None


def main() -> None:
    parser = argparse.ArgumentParser(description="Kontur mit Benutzer- und Dateispeicher starten")
    parser.add_argument("--port", type=int, default=4173)
    arguments = parser.parse_args()
    initial_password = ensure_users()
    server = ThreadingHTTPServer(("127.0.0.1", arguments.port), KonturRequestHandler)
    print(f"Kontur läuft unter http://localhost:{arguments.port}")
    print(f"Datendatei: {USER_DATA}")
    if initial_password:
        print("Erster Administrator: admin")
        print(f"Einmaliges Passwort: {initial_password}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
