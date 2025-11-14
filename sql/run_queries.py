"""Execute analytical SQL queries and export the primary result set."""

from __future__ import annotations

import sqlite3
from pathlib import Path
from typing import Dict, List, Tuple

import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
SQL_PATH = BASE_DIR / "sql" / "analytics.sql"
DB_PATH = DATA_DIR / "ecommerce.db"
OUTPUT_PATH = DATA_DIR / "analytics_results.csv"


def _parse_queries(sql_path: Path) -> List[Tuple[str, str]]:
    if not sql_path.exists():
        raise FileNotFoundError(f"Analytics SQL file not found: {sql_path}")

    queries: List[Tuple[str, str]] = []
    current_name: str | None = None
    current_lines: List[str] = []

    with sql_path.open("r", encoding="utf-8") as file:
        for raw_line in file:
            stripped = raw_line.strip()
            if stripped.startswith("-- QUERY:"):
                if current_name and current_lines:
                    query = "".join(current_lines).strip()
                    if query.endswith(";"):
                        query = query[:-1]
                    queries.append((current_name, query))
                    current_lines = []
                current_name = stripped.split(":", 1)[1].strip()
            else:
                if current_name:
                    current_lines.append(raw_line)

    if current_name and current_lines:
        query = "".join(current_lines).strip()
        if query.endswith(";"):
            query = query[:-1]
        queries.append((current_name, query))

    return queries


def run_queries() -> Dict[str, pd.DataFrame]:
    if not DB_PATH.exists():
        raise FileNotFoundError(
            f"SQLite database not found at {DB_PATH}. Run the ingestion pipeline before executing analytics."
        )

    queries = _parse_queries(SQL_PATH)
    if not queries:
        raise ValueError("No queries parsed from analytics.sql. Check that -- QUERY markers are present.")

    results: Dict[str, pd.DataFrame] = {}
    with sqlite3.connect(DB_PATH) as conn:
        for name, query in queries:
            results[name] = pd.read_sql_query(query, conn)

    primary_df = results.get("primary_order_items")
    if primary_df is None:
        raise KeyError("Primary result set 'primary_order_items' is required but was not found.")

    primary_df.to_csv(OUTPUT_PATH, index=False)

    print(f"Primary analytics exported to {OUTPUT_PATH.relative_to(BASE_DIR)}")

    revenue_df = results.get("revenue_per_customer")
    category_df = results.get("revenue_per_category")
    top_recent_df = results.get("top_customers_last_90_days")

    if revenue_df is not None and not revenue_df.empty:
        top_row = revenue_df.iloc[0]
        print(
            "Highest lifetime revenue customer: "
            f"{top_row['customer_name']} (ID {top_row['customer_id']}) "
            f"with ${top_row['total_revenue']:.2f}"
        )

    if category_df is not None and not category_df.empty:
        lead_category = category_df.iloc[0]
        print(
            f"Top category by revenue: {lead_category['category']} "
            f"(${lead_category['category_revenue']:.2f})"
        )

    if top_recent_df is not None and not top_recent_df.empty:
        recent_top = top_recent_df.iloc[0]
        print(
            "Top customer (last 90 days): "
            f"{recent_top['customer_name']} with ${recent_top['revenue_last_90d']:.2f} "
            f"across {int(recent_top['orders_last_90d'])} orders"
        )

    return results


if __name__ == "__main__":
    run_queries()

