-- Primary multi-table join returning enriched order line details.
-- Joins leverage indexes on customers(customer_id), orders(order_id, order_date), order_items(order_id, product_id).
-- This query is exported to data/analytics_results.csv by run_queries.py.
-- QUERY: primary_order_items
SELECT
    c.customer_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    c.email,
    o.order_id,
    DATE(o.order_date) AS order_date,
    o.order_status,
    p.product_name,
    p.category,
    oi.quantity,
    oi.unit_price,
    oi.discount,
    ROUND(oi.total_item_value, 2) AS total_item_value,
    pay.payment_method,
    pay.payment_status
FROM orders AS o
INNER JOIN customers AS c ON c.customer_id = o.customer_id
INNER JOIN order_items AS oi ON oi.order_id = o.order_id
INNER JOIN products AS p ON p.product_id = oi.product_id
LEFT JOIN payments AS pay ON pay.order_id = o.order_id
ORDER BY o.order_date DESC, o.order_id;

-- Revenue per customer using order totals; uses idx_orders_customer and idx_orders_date.
-- QUERY: revenue_per_customer
SELECT
    c.customer_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    COUNT(DISTINCT o.order_id) AS orders_placed,
    ROUND(SUM(o.total_amount), 2) AS total_revenue,
    ROUND(AVG(o.total_amount), 2) AS avg_order_value
FROM orders AS o
INNER JOIN customers AS c ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.first_name, c.last_name
ORDER BY total_revenue DESC;

-- Revenue by product category. Uses idx_order_items_product for grouping efficiency.
-- QUERY: revenue_per_category
SELECT
    p.category,
    ROUND(SUM(oi.total_item_value), 2) AS category_revenue,
    SUM(oi.quantity) AS units_sold,
    COUNT(DISTINCT oi.order_id) AS orders_impacted
FROM order_items AS oi
INNER JOIN products AS p ON p.product_id = oi.product_id
GROUP BY p.category
ORDER BY category_revenue DESC;

-- Revenue captured in the last 90 days relative to the latest order date.
-- QUERY: revenue_last_90_days
WITH params AS (
    SELECT DATE(MAX(order_date)) AS max_order_date FROM orders
),
windowed_orders AS (
    SELECT
        o.*
    FROM orders AS o, params
    WHERE DATE(o.order_date) >= DATE(params.max_order_date, '-90 day')
)
SELECT
    DATE(o.order_date) AS order_date,
    ROUND(SUM(o.total_amount), 2) AS daily_revenue,
    COUNT(DISTINCT o.order_id) AS orders_count
FROM windowed_orders AS o
GROUP BY DATE(o.order_date)
ORDER BY DATE(o.order_date);

-- Top 10 customers by revenue in the last 90 days window.
-- QUERY: top_customers_last_90_days
WITH params AS (
    SELECT DATE(MAX(order_date)) AS max_order_date FROM orders
),
recent_orders AS (
    SELECT
        o.*
    FROM orders AS o, params
    WHERE DATE(o.order_date) >= DATE(params.max_order_date, '-90 day')
)
SELECT
    c.customer_id,
    c.first_name || ' ' || c.last_name AS customer_name,
    ROUND(SUM(o.total_amount), 2) AS revenue_last_90d,
    COUNT(DISTINCT o.order_id) AS orders_last_90d
FROM recent_orders AS o
INNER JOIN customers AS c ON c.customer_id = o.customer_id
GROUP BY c.customer_id, c.first_name, c.last_name
ORDER BY revenue_last_90d DESC
LIMIT 10;

