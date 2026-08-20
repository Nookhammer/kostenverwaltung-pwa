from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

from document_parser import parse_notes


APP_DIRECTORY = Path(__file__).resolve().parents[1]
DEFAULT_TARGET = APP_DIRECTORY / "data" / "seed" / "user-data.json"


def main() -> None:
    parser = argparse.ArgumentParser(description="Zahlungsnotizen in strukturierte Belege migrieren")
    parser.add_argument("--apply", action="store_true", help="Migration tatsächlich speichern")
    parser.add_argument("--target", type=Path, default=DEFAULT_TARGET)
    arguments = parser.parse_args()

    data = json.loads(arguments.target.read_text(encoding="utf-8"))
    migrated_investments = 0
    created_documents = 0
    remaining_lines = 0

    for investment in data["investments"]:
        documents, remaining_notes = parse_notes(investment.get("notes", ""), investment["id"])
        existing_ids = {document["id"] for document in investment.get("documents", [])}
        new_documents = [document for document in documents if document["id"] not in existing_ids]
        if not new_documents:
            continue
        investment.setdefault("documents", []).extend(new_documents)
        investment["notes"] = remaining_notes
        migrated_investments += 1
        created_documents += len(new_documents)
        remaining_lines += len([line for line in remaining_notes.splitlines() if line.strip()])

    print(f"Investitionen mit neuen Belegen: {migrated_investments}")
    print(f"Erzeugte Belege: {created_documents}")
    print(f"Verbleibende Notizzeilen: {remaining_lines}")

    if not arguments.apply:
        print("Vorschau beendet. Mit --apply wird die Migration gespeichert.")
        return

    backup = arguments.target.with_name(f"{arguments.target.stem}.before-document-migration.json")
    suffix = 2
    while backup.exists():
        backup = arguments.target.with_name(f"{arguments.target.stem}.before-document-migration-{suffix}.json")
        suffix += 1
    shutil.copy2(arguments.target, backup)
    temporary = arguments.target.with_suffix(".json.tmp")
    temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    temporary.replace(arguments.target)
    print(f"Sicherung: {backup}")
    print(f"Gespeichert: {arguments.target}")


if __name__ == "__main__":
    main()