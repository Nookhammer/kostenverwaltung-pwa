from __future__ import annotations

import json
import re
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import openpyxl

from document_parser import parse_notes


ROOT = Path(__file__).resolve().parents[2]
DEFAULT_SOURCE = ROOT / "Kostenplanung.xlsx"
DEFAULT_TARGET = Path(__file__).resolve().parents[1] / "data" / "seed" / "initial-data.json"


def slug(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", normalized.lower()).strip("-")


def number(value: Any) -> float:
    return float(value) if isinstance(value, (int, float)) else 0.0


def category(value: Any) -> str:
    labels = {
        "Inneineinrichtung": "Inneneinrichtung",
        "Haus": "Haus",
        "Garten": "Garten",
        "Sonstiges": "Sonstiges",
    }
    return labels.get(str(value or ""), str(value or "Allgemein"))


def investment(sheet: Any, row: int, status: str) -> dict[str, Any]:
    name = str(sheet.cell(row, 1).value).strip()
    planned = number(sheet.cell(row, 2).value or sheet.cell(row, 3).value)
    actual = number(sheet.cell(row, 4).value)
    details = sheet.cell(row, 6).value
    priority = int(details) if status == "planned" and isinstance(details, (int, float)) else None

    investment_id = f"house-{row}-{slug(name)}"
    notes = "" if priority else str(details or "")
    documents, remaining_notes = parse_notes(notes, investment_id)

    return {
        "id": investment_id,
        "projectId": "house-project",
        "name": name,
        "category": category(sheet.cell(row, 9).value),
        "status": status,
        "plannedAmount": planned,
        "actualAmount": actual,
        "priority": priority,
        "notes": remaining_notes,
        "documents": documents,
        "completed": str(sheet.cell(row, 7).value or "").lower() == "x",
        "createdAt": "2026-08-20T00:00:00.000Z",
    }


def main() -> None:
    import argparse

    parser = argparse.ArgumentParser(description="Importiere Excel-Daten als Seed-JSON")
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE, help="Pfad zur Excel-Datei")
    parser.add_argument("--target", type=Path, default=DEFAULT_TARGET, help="Pfad zur Ziel-JSON")
    args = parser.parse_args()

    source = args.source.resolve()
    target = args.target.resolve()
    if not source.exists():
        raise SystemExit(f"Excel-Datei nicht gefunden: {source}")

    workbook = openpyxl.load_workbook(source, data_only=False)
    offers = workbook["Angebote"]
    planning = workbook["Kostenplanung"]

    investments = []
    for row in range(3, 71):
        if offers.cell(row, 1).value:
            status = "completed" if str(offers.cell(row, 7).value or "").lower() == "x" else "ongoing"
            investments.append(investment(offers, row, status))

    for row in range(78, 122):
        if offers.cell(row, 1).value:
            investments.append(investment(offers, row, "planned"))

    budgets = []
    for row in range(4, 8):
        name = str(planning.cell(row, 1).value or "").strip()
        if name:
            budgets.append({
                "id": f"budget-{slug(name)}",
                "projectId": "house-project",
                "name": name,
                "amount": number(planning.cell(row, 2).value),
                "note": str(planning.cell(row, 3).value or ""),
                "depositPlans": [],
            })

    data = {
        "version": 1,
        "importedAt": datetime.now(timezone.utc).isoformat(),
        "source": source.name,
        "projects": [{
            "id": "house-project",
            "name": "Hausprojekt",
            "type": "Haus",
            "description": "Neubau, Innenausbau und Außenanlagen",
            "color": "#1f6b4f",
            "icon": "house",
            "createdAt": "2024-01-01T00:00:00.000Z",
        }],
        "budgets": budgets,
        "investments": investments,
        "items": [],
        "accounts": [],
        "bookings": [],
        "offers": [],
        "todos": [],
    }

    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Imported {len(investments)} investments and {len(budgets)} budgets to {target}")


if __name__ == "__main__":
    main()