from __future__ import annotations

import hashlib
import re
from datetime import datetime
from typing import Any


EURO_AMOUNT = re.compile(r"(?<!\d)(\d[\d .\u00a0]*?(?:[,.]\d{1,2})?)\s*€")
DECIMAL_AFTER_COLON = re.compile(r":\s*(\d[\d .\u00a0]*,\d{2})(?=\s|$|\()")
FULL_DATE = re.compile(r"\b([0-3]?\d)[./]([01]?\d)[./](\d{2}|\d{4})\b")
INVOICE_WORDS = re.compile(
    r"rechnung|rech\.?\s*nr|beleg|honorarnote|bestellnummer|gebühr|vorschreibung",
    re.IGNORECASE,
)


def parse_number(value: str) -> float:
    normalized = value.replace(" ", "").replace("\u00a0", "")
    if "," in normalized:
        normalized = normalized.replace(".", "").replace(",", ".")
    elif normalized.count(".") > 1:
        normalized = normalized.replace(".", "")
    return round(float(normalized), 2)


def find_amount(line: str) -> float | None:
    suffix = line.rsplit(":", 1)[-1]
    matches = EURO_AMOUNT.findall(suffix)
    if not matches:
        matches = EURO_AMOUNT.findall(line)
    if matches:
        return parse_number(matches[0])
    decimal_match = DECIMAL_AFTER_COLON.search(line)
    return parse_number(decimal_match.group(1)) if decimal_match else None


def find_date(line: str) -> str:
    match = FULL_DATE.search(line)
    if not match:
        return ""
    day, month, year = match.groups()
    year = f"20{year}" if len(year) == 2 else year
    try:
        return datetime(int(year), int(month), int(day)).date().isoformat()
    except ValueError:
        return ""


def find_reference(line: str) -> str:
    reference = line.split(":", 1)[0].strip()
    return reference[:120] if reference else "Übernommener Beleg"


def parse_notes(notes: str, investment_id: str) -> tuple[list[dict[str, Any]], str]:
    documents = []
    remaining_lines = []
    for index, raw_line in enumerate(str(notes or "").splitlines()):
        line = raw_line.strip()
        if not line:
            continue
        amount = find_amount(line)
        is_invoice = bool(INVOICE_WORDS.search(line))
        if amount is None and not is_invoice:
            remaining_lines.append(line)
            continue
        digest = hashlib.sha1(f"{investment_id}:{index}:{line}".encode("utf-8")).hexdigest()[:12]
        documents.append({
            "id": f"legacy-{digest}",
            "type": "invoice" if is_invoice else "payment",
            "date": find_date(line),
            "reference": find_reference(line),
            "amount": amount or 0.0,
            "paid": True,
            "notes": line,
            "importedFromNotes": True,
        })
    return documents, "\n".join(remaining_lines)