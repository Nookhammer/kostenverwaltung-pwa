from __future__ import annotations

import argparse
import json
from pathlib import Path

COLLECTIONS = ("projects", "budgets", "investments", "items", "accounts", "bookings", "offers", "todos")


def normalize(data: dict) -> dict:
    for key in COLLECTIONS:
        if key not in data or not isinstance(data[key], list):
            data[key] = []
    return data


def sql_escape(value: str) -> str:
    return value.replace("'", "''")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate a D1 seed migration from app JSON data")
    parser.add_argument("--input", default="data/seed/user-data.json", help="Path to JSON state file")
    parser.add_argument("--output", default="migrations/0002_seed_data.sql", help="Path to SQL output file")
    args = parser.parse_args()

    root = Path(__file__).resolve().parents[1]
    input_path = (root / args.input).resolve()
    output_path = (root / args.output).resolve()

    if not input_path.exists():
        raise SystemExit(f"Input file not found: {input_path}")

    data = json.loads(input_path.read_text(encoding="utf-8"))
    normalize(data)
    payload = json.dumps(data, ensure_ascii=False)

    sql = (
        "INSERT INTO app_state (id, data_json, updated_at)\n"
        "VALUES (1, '{data_json}', datetime('now'))\n"
        "ON CONFLICT(id) DO UPDATE SET data_json = excluded.data_json, updated_at = excluded.updated_at;\n"
    ).format(data_json=sql_escape(payload))

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(sql, encoding="utf-8")
    print(f"Wrote: {output_path}")


if __name__ == "__main__":
    main()
