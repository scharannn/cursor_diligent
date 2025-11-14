"""SQLite ingestion pipeline for the mini e-commerce project."""

from __future__ import annotations

import sqlite3
from dataclasses import dataclass, field
import math
from pathlib import Path
from typing import Dict, Iterable, List

import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
DATABASE_PATH = DATA_DIR / "ecommerce.db"


@dataclass(frozen=True)
class TableConfig:
    name: str
    csv_filename: str
    create_sql: str
    expected_columns: Iterable[str]
    numeric_columns: Iterable[str] = field(default_factory=list)
    date_columns: Iterable[str] = field(default_factory=list)
    not_null_columns: Iterable[str] = field(default_factory=list)
    indexes: Iterable[str] = field(default_factory=list)


TABLE_CONFIGS: List[TableConfig] = [
    TableConfig(
        name="customers",
        csv_filename="customers.csv",
        create_sql="""
        CREATE TABLE IF NOT EXISTS customers (
            customer_id TEXT PRIMARY KEY,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            phone_number TEXT,
            city TEXT,
            state TEXT,
            segment TEXT,
            signup_date TEXT NOT NULL,
            loyalty_score REAL NOT NULL,
            order_propensity REAL NOT NULL
        );
        """,
        expected_columns=[
            "customer_id",
            "first_name",
            "last_name",
            "email",
            "phone_number",
            "city",
            "state",
            "segment",
            "signup_date",
            "loyalty_score",
            "order_propensity",
        ],
        numeric_columns=["loyalty_score", "order_propensity"],
        date_columns=["signup_date"],
        not_null_columns=["customer_id", "first_name", "last_name", "email", "signup_date"],
        indexes=[
            "CREATE INDEX IF NOT EXISTS idx_customers_state ON customers(state);",
            "CREATE INDEX IF NOT EXISTS idx_customers_segment ON customers(segment);",
        ],
    ),
    TableConfig(
        name="products",
        csv_filename="products.csv",
        create_sql="""
        CREATE TABLE IF NOT EXISTS products (
            product_id TEXT PRIMARY KEY,
            product_name TEXT NOT NULL,
            category TEXT NOT NULL,
            unit_price REAL NOT NULL,
            cost REAL NOT NULL,
            available_stock INTEGER NOT NULL,
            active TEXT
        );
        """,
        expected_columns=[
            "product_id",
            "product_name",
            "category",
            "unit_price",
            "available_stock",
            "active",
            "cost",
        ],
        numeric_columns=["unit_price", "cost", "available_stock"],
        not_null_columns=["product_id", "product_name", "category"],
        indexes=[
            "CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);",
            "CREATE INDEX IF NOT EXISTS idx_products_active ON products(active);",
        ],
    ),
    TableConfig(
        name="orders",
        csv_filename="orders.csv",
        create_sql="""
        CREATE TABLE IF NOT EXISTS orders (
            order_id TEXT PRIMARY KEY,
            customer_id TEXT NOT NULL REFERENCES customers(customer_id),
            order_date TEXT NOT NULL,
            order_status TEXT NOT NULL,
            shipping_method TEXT,
            order_channel TEXT,
            promo_code TEXT,
            gift_order TEXT,
            item_count INTEGER NOT NULL,
            subtotal REAL NOT NULL,
            shipping_cost REAL NOT NULL,
            tax_amount REAL NOT NULL,
            total_amount REAL NOT NULL
        );
        """,
        expected_columns=[
            "order_id",
            "customer_id",
            "order_date",
            "order_status",
            "shipping_method",
            "order_channel",
            "promo_code",
            "gift_order",
            "item_count",
            "subtotal",
            "shipping_cost",
            "tax_amount",
            "total_amount",
        ],
        numeric_columns=["item_count", "subtotal", "shipping_cost", "tax_amount", "total_amount"],
        date_columns=["order_date"],
        not_null_columns=["order_id", "customer_id", "order_date", "order_status"],
        indexes=[
            "CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);",
            "CREATE INDEX IF NOT EXISTS idx_orders_date ON orders(order_date);",
        ],
    ),
    TableConfig(
        name="order_items",
        csv_filename="order_items.csv",
        create_sql="""
        CREATE TABLE IF NOT EXISTS order_items (
            order_item_id TEXT PRIMARY KEY,
            order_id TEXT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
            product_id TEXT NOT NULL REFERENCES products(product_id),
            quantity INTEGER NOT NULL,
            unit_price REAL NOT NULL,
            discount REAL NOT NULL,
            total_item_value REAL NOT NULL
        );
        """,
        expected_columns=[
            "order_item_id",
            "order_id",
            "product_id",
            "quantity",
            "unit_price",
            "discount",
            "total_item_value",
        ],
        numeric_columns=["quantity", "unit_price", "discount", "total_item_value"],
        not_null_columns=["order_item_id", "order_id", "product_id"],
        indexes=[
            "CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);",
            "CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);",
        ],
    ),
    TableConfig(
        name="payments",
        csv_filename="payments.csv",
        create_sql="""
        CREATE TABLE IF NOT EXISTS payments (
            payment_id TEXT PRIMARY KEY,
            order_id TEXT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
            payment_date TEXT NOT NULL,
            amount REAL NOT NULL,
            payment_method TEXT NOT NULL,
            payment_status TEXT NOT NULL,
            transaction_reference TEXT
        );
        """,
        expected_columns=[
            "payment_id",
            "order_id",
            "payment_date",
            "amount",
            "payment_method",
            "payment_status",
            "transaction_reference",
        ],
        numeric_columns=["amount"],
        date_columns=["payment_date"],
        not_null_columns=["payment_id", "order_id", "payment_date", "payment_method", "payment_status"],
        indexes=[
            "CREATE INDEX IF NOT EXISTS idx_payments_order ON payments(order_id);",
            "CREATE INDEX IF NOT EXISTS idx_payments_method ON payments(payment_method);",
            "CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(payment_status);",
        ],
    ),
]


def _load_dataframe(config: TableConfig) -> pd.DataFrame:
    csv_path = DATA_DIR / config.csv_filename
    if not csv_path.exists():
        raise FileNotFoundError(f"Missing CSV file for table '{config.name}': {csv_path}")

    df = pd.read_csv(csv_path)
    missing_columns = set(config.expected_columns) - set(df.columns)
    if missing_columns:
        raise ValueError(f"CSV '{config.csv_filename}' is missing columns: {sorted(missing_columns)}")

    df = df.loc[:, config.expected_columns]

    for column in config.numeric_columns:
        df[column] = pd.to_numeric(df[column], errors="coerce")

    for column in config.date_columns:
        df[column] = pd.to_datetime(df[column], errors="coerce").dt.strftime("%Y-%m-%d %H:%M:%S")

    for column in config.not_null_columns:
        if df[column].isna().any():
            raise ValueError(
                f"Column '{column}' in table '{config.name}' contains null values but is declared NOT NULL."
            )

    return df


def _create_database() -> sqlite3.Connection:
    if DATABASE_PATH.exists():
        DATABASE_PATH.unlink()
    conn = sqlite3.connect(DATABASE_PATH)
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def _create_schema(conn: sqlite3.Connection) -> None:
    cursor = conn.cursor()
    for config in TABLE_CONFIGS:
        cursor.execute(f"DROP TABLE IF EXISTS {config.name};")
        cursor.executescript(config.create_sql)
    conn.commit()


def _create_indexes(conn: sqlite3.Connection) -> None:
    cursor = conn.cursor()
    for config in TABLE_CONFIGS:
        for statement in config.indexes:
            cursor.execute(statement)
    conn.commit()


def _summarise_dataframe(df: pd.DataFrame, config: TableConfig) -> Dict[str, Dict]:
    missing_counts = df.isna().sum().to_dict()
    numeric_stats = {}
    for column in config.numeric_columns:
        series = df[column].dropna()
        if not series.empty:
            numeric_stats[column] = {
                "min": float(series.min()),
                "max": float(series.max()),
                "mean": float(series.mean()),
            }
        else:
            numeric_stats[column] = {"min": math.nan, "max": math.nan, "mean": math.nan}  # type: ignore[name-defined]
    return {"rows_inserted": int(len(df)), "missing_values": missing_counts, "numeric_stats": numeric_stats}


def _insert_dataframe(conn: sqlite3.Connection, df: pd.DataFrame, table_name: str) -> None:
    df.to_sql(table_name, conn, if_exists="append", index=False)


def run_ingestion_pipeline() -> Dict[str, Dict]:
    """Run the SQLite ingestion pipeline.

    Returns:
        A dictionary keyed by table name with summary statistics.
    """
    summaries: Dict[str, Dict] = {}
    try:
        conn = _create_database()
        _create_schema(conn)
        for config in TABLE_CONFIGS:
            df = _load_dataframe(config)
            summary = _summarise_dataframe(df, config)
            _insert_dataframe(conn, df, config.name)
            summaries[config.name] = summary
        _create_indexes(conn)
        conn.commit()
    except Exception as exc:  # pragma: no cover - defensive catch-all
        raise RuntimeError(f"Ingestion pipeline failed: {exc}") from exc
    finally:
        if "conn" in locals():
            conn.close()

    for table, summary in summaries.items():
        print(f"Table: {table}")
        print(f"  Rows inserted: {summary['rows_inserted']}")
        print("  Missing values:")
        for column, count in summary["missing_values"].items():
            if count > 0:
                print(f"    {column}: {count}")
        if not any(count > 0 for count in summary["missing_values"].values()):
            print("    None")
        print("  Numeric stats:")
        for column, stats in summary["numeric_stats"].items():
            min_val = stats.get("min")
            max_val = stats.get("max")
            mean_val = stats.get("mean")
            print(f"    {column}: min={min_val:.2f}, max={max_val:.2f}, mean={mean_val:.2f}")
        print("-" * 40)

    return summaries


if __name__ == "__main__":
    run_ingestion_pipeline()

