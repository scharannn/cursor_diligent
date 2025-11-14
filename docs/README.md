# Mini E-Commerce Data Pipeline

## Overview
This project generates a reproducible synthetic retail dataset, normalises it into an SQLite database, and runs analytical SQL queries to surface customer and category level insights. The pipeline is deterministic and self-contained—no external data sources or APIs are required.

## Prerequisites
- Python 3.10+
- SQLite (bundled with Python)
- Python packages: `pandas`, `numpy`

Install Python dependencies once:
```
python -m pip install pandas numpy
```

## Execution Order
Run the following commands from the project root (`F:\cursor_diligent`):

1. Generate synthetic CSV datasets  
   `python src/generate_data.py`

2. Ingest datasets into SQLite with validation and summary reporting  
   `python src/ingest_to_sqlite.py`

3. Run multi-table analytical SQL queries and export the primary result set  
   `python sql/run_queries.py`

Each step prints informative status messages in the console. Rerunning any step overwrites the corresponding outputs to keep artefacts in sync.

## Expected Outputs
- `data/customers.csv`, `data/products.csv`, `data/orders.csv`, `data/order_items.csv`, `data/payments.csv`  
  Synthetic source datasets (500–1,000 rows each) with realistic noise, pricing patterns, and relational integrity.

- `data/ecommerce.db`  
  Normalised SQLite database containing five tables with primary/foreign keys and performance indexes.

- `data/analytics_results.csv`  
  Export of the primary multi-table join defined in `sql/analytics.sql`, suitable for downstream BI exploration.

Console output from the ingestion and analytics steps includes row counts, data quality summaries, descriptive statistics, and headline business insights.

## Project Structure
- `src/generate_data.py` – deterministic data generation (Pareto order frequency, Gaussian pricing, controlled missingness/outliers)
- `src/ingest_to_sqlite.py` – schema creation, ingestion, validation, and quality reporting
- `sql/analytics.sql` – documented analytical queries (joins, groupings, window filters)
- `sql/run_queries.py` – SQL execution harness and CSV export
- `docs/data_dictionary.md` – column-level metadata and constraints for all datasets

## Reproducibility Notes
- Random determinations use a fixed seed (`42`) so reruns produce identical datasets.
- The synthetic timeline spans the 12 months prior to 2025-10-31, ensuring consistent “last 90 days” analytics.
- The ingestion step recreates `ecommerce.db` on each run to simplify refreshes.

