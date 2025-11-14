"""Synthetic data generation for the mini e-commerce pipeline."""

from __future__ import annotations

import math
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable, List

import numpy as np
import pandas as pd


SEED = 42
RNG = np.random.default_rng(SEED)

BASE_DIR = Path(__file__).resolve().parents[1]
DATA_DIR = BASE_DIR / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

REFERENCE_END_DATE = pd.Timestamp("2025-10-31")
REFERENCE_START_DATE = REFERENCE_END_DATE - pd.DateOffset(months=12)


@dataclass(frozen=True)
class PriceProfile:
    category: str
    mean: float
    std: float


PRICE_PROFILES: List[PriceProfile] = [
    PriceProfile("Electronics", 320.0, 85.0),
    PriceProfile("Home & Kitchen", 95.0, 25.0),
    PriceProfile("Fashion", 65.0, 18.0),
    PriceProfile("Beauty & Health", 45.0, 12.0),
    PriceProfile("Sports & Outdoors", 120.0, 30.0),
    PriceProfile("Toys & Games", 55.0, 15.0),
    PriceProfile("Books & Media", 28.0, 8.0),
    PriceProfile("Groceries", 15.0, 6.0),
]


def _random_dates(count: int, start: pd.Timestamp, end: pd.Timestamp) -> pd.Series:
    total_seconds = int((end - start).total_seconds())
    offsets = RNG.integers(0, total_seconds, size=count)
    return pd.to_datetime(offsets, unit="s", origin=start)


def _sample_with_probabilities(values: Iterable[str], count: int, weights: Iterable[float]) -> np.ndarray:
    values_list = list(values)
    weights_array = np.array(list(weights), dtype=float)
    weights_array = weights_array / weights_array.sum()
    return RNG.choice(values_list, size=count, p=weights_array)


def _apply_missingness(series: pd.Series, probability: float) -> pd.Series:
    mask = RNG.random(len(series)) < probability
    series = series.copy()
    series[mask] = pd.NA
    return series


def generate_customers(n_customers: int = 600) -> pd.DataFrame:
    first_names = [
        "Avery",
        "Logan",
        "Harper",
        "Mason",
        "Elliott",
        "Nova",
        "Finn",
        "Zoe",
        "Jude",
        "Mila",
        "Kai",
        "Isla",
        "Leo",
        "Hazel",
        "Beau",
        "Aria",
        "Luca",
        "Maya",
        "Sage",
        "Quinn",
    ]
    last_names = [
        "Anderson",
        "Bennett",
        "Campbell",
        "Diaz",
        "Edwards",
        "Foster",
        "Garcia",
        "Harris",
        "Iverson",
        "Johnson",
        "Kim",
        "Lopez",
        "Mitchell",
        "Nguyen",
        "Owens",
        "Patel",
        "Robinson",
        "Simmons",
        "Turner",
        "Williams",
    ]

    cities = [
        ("New York", "NY"),
        ("Los Angeles", "CA"),
        ("Chicago", "IL"),
        ("Houston", "TX"),
        ("Phoenix", "AZ"),
        ("Seattle", "WA"),
        ("Denver", "CO"),
        ("Miami", "FL"),
        ("Boston", "MA"),
        ("Atlanta", "GA"),
        ("Minneapolis", "MN"),
        ("Portland", "OR"),
        ("Austin", "TX"),
        ("Charlotte", "NC"),
        ("San Francisco", "CA"),
    ]
    city_state = RNG.choice(cities, size=n_customers)
    first = RNG.choice(first_names, size=n_customers)
    last = RNG.choice(last_names, size=n_customers)

    propensity = RNG.pareto(a=1.8, size=n_customers) + 1.0
    loyalty_score = np.clip(RNG.normal(loc=68, scale=15, size=n_customers), 5, 100)

    customer_df = pd.DataFrame(
        {
            "customer_id": [f"CUST{idx:05d}" for idx in range(1, n_customers + 1)],
            "first_name": first,
            "last_name": last,
            "email": [
                f"{f.lower()}.{l.lower()}{idx:03d}@example.com"
                for idx, (f, l) in enumerate(zip(first, last), start=1)
            ],
            "phone_number": [f"555-{RNG.integers(200, 999):03d}-{RNG.integers(1000, 9999):04d}" for _ in range(n_customers)],
            "city": [city for city, _ in city_state],
            "state": [state for _, state in city_state],
            "segment": _sample_with_probabilities(
                ["Standard", "Prime", "Business"], n_customers, weights=[0.65, 0.25, 0.10]
            ),
            "signup_date": _random_dates(n_customers, REFERENCE_START_DATE - pd.DateOffset(months=9), REFERENCE_END_DATE),
            "loyalty_score": loyalty_score.round(1),
            "order_propensity": propensity,
        }
    )

    customer_df["phone_number"] = _apply_missingness(customer_df["phone_number"], probability=0.08)
    customer_df["segment"] = _apply_missingness(customer_df["segment"], probability=0.03)

    return customer_df


def generate_products(n_products: int = 550) -> pd.DataFrame:
    product_ids = [f"PROD{idx:05d}" for idx in range(1, n_products + 1)]
    categories = _sample_with_probabilities(
        [profile.category for profile in PRICE_PROFILES],
        n_products,
        weights=[0.18, 0.14, 0.14, 0.12, 0.12, 0.10, 0.10, 0.10],
    )

    category_to_profile = {profile.category: profile for profile in PRICE_PROFILES}
    prices = []
    for category in categories:
        profile = category_to_profile[category]
        price = max(4.0, RNG.normal(loc=profile.mean, scale=profile.std))
        if RNG.random() < 0.015:
            price *= RNG.uniform(2.2, 3.1)
        prices.append(price)

    cost_multiplier = RNG.uniform(0.45, 0.7, size=n_products)
    product_df = pd.DataFrame(
        {
            "product_id": product_ids,
            "product_name": [f"{category.split()[0]} Item {idx:03d}" for idx, category in enumerate(categories, start=1)],
            "category": categories,
            "unit_price": np.round(prices, 2),
            "available_stock": RNG.integers(20, 500, size=n_products),
            "active": _sample_with_probabilities(["Y", "N"], n_products, weights=[0.94, 0.06]),
        }
    )

    product_df["cost"] = np.round(product_df["unit_price"] * cost_multiplier, 2)
    product_df["active"] = _apply_missingness(product_df["active"], probability=0.02)

    return product_df


def _adjust_item_counts(counts: np.ndarray, max_total: int) -> np.ndarray:
    total = counts.sum()
    while total > max_total:
        idx = RNG.integers(0, len(counts))
        if counts[idx] > 1:
            counts[idx] -= 1
            total -= 1
    return counts


def generate_orders(customers: pd.DataFrame, n_orders: int = 650) -> pd.DataFrame:
    weights = customers["order_propensity"].to_numpy()
    weights = weights / weights.sum()
    customer_ids = RNG.choice(customers["customer_id"], size=n_orders, p=weights)

    order_dates = _random_dates(n_orders, REFERENCE_START_DATE, REFERENCE_END_DATE)
    order_df = pd.DataFrame(
        {
            "order_id": [f"ORD{idx:06d}" for idx in range(1, n_orders + 1)],
            "customer_id": customer_ids,
            "order_date": order_dates,
            "order_status": _sample_with_probabilities(
                ["Completed", "Processing", "Cancelled", "Returned"],
                n_orders,
                weights=[0.78, 0.12, 0.06, 0.04],
            ),
            "shipping_method": _sample_with_probabilities(
                ["Ground", "2-Day", "Overnight", "In-Store Pickup"],
                n_orders,
                weights=[0.55, 0.25, 0.12, 0.08],
            ),
            "order_channel": _sample_with_probabilities(
                ["Website", "Mobile App", "Marketplace", "Call Center"],
                n_orders,
                weights=[0.52, 0.32, 0.12, 0.04],
            ),
        }
    )

    order_df["shipping_method"] = _apply_missingness(order_df["shipping_method"], probability=0.035)
    order_df["promo_code"] = _apply_missingness(
        pd.Series(
            RNG.choice(
                ["FREESHIP", "WELCOME10", "LOYAL20", "SPRING15", "FLASH5", ""],
                size=n_orders,
                p=[0.07, 0.08, 0.05, 0.05, 0.05, 0.70],
            )
        ).replace("", pd.NA),
        probability=0.0,
    )
    order_df["gift_order"] = _sample_with_probabilities(["Y", "N"], n_orders, weights=[0.08, 0.92])
    order_df["gift_order"] = _apply_missingness(order_df["gift_order"], probability=0.015)

    order_df["item_count"] = 0
    order_df["subtotal"] = 0.0
    order_df["shipping_cost"] = 0.0
    order_df["tax_amount"] = 0.0
    order_df["total_amount"] = 0.0

    return order_df


def generate_order_items(
    orders: pd.DataFrame, products: pd.DataFrame, max_items: int = 950
) -> pd.DataFrame:
    items_per_order = RNG.choice([1, 2, 3], size=len(orders), p=[0.55, 0.3, 0.15])
    items_per_order = _adjust_item_counts(items_per_order, max_total=max_items)

    product_pool = products.loc[products["active"].fillna("Y") == "Y"].reset_index(drop=True)
    if product_pool.empty:
        product_pool = products.copy()

    records: List[dict] = []
    item_id = 1
    for order_idx, order_row in enumerate(orders.itertuples(index=False)):
        count = items_per_order[order_idx]
        chosen_products = product_pool.sample(count, replace=False, random_state=RNG.integers(0, 10_000))
        for _, prod in chosen_products.iterrows():
            quantity = int(RNG.integers(1, 5))
            unit_price = float(prod.unit_price * RNG.normal(loc=1.0, scale=0.06))
            if RNG.random() < 0.01:
                unit_price *= RNG.uniform(1.8, 2.5)
            unit_price = round(max(unit_price, 2.5), 2)
            discount = float(np.clip(RNG.normal(loc=0.08, scale=0.06), 0.0, 0.35))
            if RNG.random() < 0.20:
                discount = 0.0
            total_value = round(quantity * unit_price * (1 - discount), 2)
            records.append(
                {
                    "order_item_id": f"ITEM{item_id:07d}",
                    "order_id": order_row.order_id,
                    "product_id": prod.product_id,
                    "quantity": quantity,
                    "unit_price": unit_price,
                    "discount": round(discount, 4),
                    "total_item_value": total_value,
                }
            )
            item_id += 1

    order_items_df = pd.DataFrame.from_records(records)
    return order_items_df


def update_order_totals(orders: pd.DataFrame, order_items: pd.DataFrame) -> pd.DataFrame:
    summary = (
        order_items.groupby("order_id")
        .agg(item_count=("order_item_id", "count"), subtotal=("total_item_value", "sum"))
        .reset_index()
    )
    orders = orders.merge(summary, on="order_id", how="left", suffixes=("", "_calc"))
    orders["item_count"] = orders["item_count_calc"].fillna(0).astype(int)
    orders["subtotal"] = orders["subtotal_calc"].fillna(0.0)

    shipping_cost = np.clip(RNG.normal(loc=9.5, scale=4.0, size=len(orders)), 0.0, None)
    free_shipping_mask = (orders["promo_code"].notna()) & (RNG.random(len(orders)) < 0.45)
    shipping_cost[free_shipping_mask] = 0.0
    shipping_cost = np.round(shipping_cost, 2)

    tax_rates = RNG.uniform(0.05, 0.095, size=len(orders))
    tax_amount = np.round(orders["subtotal"] * tax_rates, 2)

    orders["shipping_cost"] = shipping_cost
    orders["tax_amount"] = tax_amount
    orders["total_amount"] = np.round(orders["subtotal"] + shipping_cost + tax_amount, 2)
    orders["subtotal"] = np.round(orders["subtotal"], 2)

    orders.drop(columns=["item_count_calc", "subtotal_calc"], inplace=True)
    return orders


def generate_payments(orders: pd.DataFrame) -> pd.DataFrame:
    payment_methods = ["Credit Card", "PayPal", "Bank Transfer", "Gift Card", "Buy Now Pay Later"]
    method_weights = [0.55, 0.22, 0.08, 0.07, 0.08]

    statuses = ["Completed", "Pending", "Failed"]
    status_weights = [0.92, 0.05, 0.03]

    payments = []
    for idx, order in orders.iterrows():
        status = RNG.choice(statuses, p=status_weights)
        method = RNG.choice(payment_methods, p=method_weights)
        payment_date = order["order_date"] + pd.to_timedelta(int(RNG.integers(0, 7)), unit="D")
        base_amount = float(order["total_amount"])

        if status == "Completed":
            amount = max(0.0, round(base_amount * RNG.normal(loc=1.0, scale=0.01), 2))
        elif status == "Pending":
            amount = round(base_amount * RNG.uniform(0.0, 1.0), 2)
        else:
            amount = 0.0

        payments.append(
            {
                "payment_id": f"PAY{idx + 1:06d}",
                "order_id": order["order_id"],
                "payment_date": payment_date,
                "amount": amount,
                "payment_method": method,
                "payment_status": status,
                "transaction_reference": f"TX-{RNG.integers(10_000_000, 99_999_999)}",
            }
        )

    payments_df = pd.DataFrame(payments)
    payments_df["transaction_reference"] = _apply_missingness(
        payments_df["transaction_reference"], probability=0.012
    )
    return payments_df


def run_data_generation() -> None:
    customers = generate_customers()
    products = generate_products()
    orders = generate_orders(customers)
    order_items = generate_order_items(orders, products)
    orders = update_order_totals(orders, order_items)
    payments = generate_payments(orders)

    customers.to_csv(DATA_DIR / "customers.csv", index=False)
    products.to_csv(DATA_DIR / "products.csv", index=False)
    orders.to_csv(DATA_DIR / "orders.csv", index=False)
    order_items.to_csv(DATA_DIR / "order_items.csv", index=False)
    payments.to_csv(DATA_DIR / "payments.csv", index=False)


if __name__ == "__main__":
    run_data_generation()

