@'
-- 1. Verify API/UI order or transfer persisted accurately across joined tables
SELECT
    o.order_id,
    u.user_id,
    u.account_status,
    o.amount,
    p.payment_status,
    o.created_at
FROM orders o
INNER JOIN users u ON o.user_id = u.user_id
LEFT JOIN payments p ON o.order_id = p.order_id
WHERE o.order_id = 'PAYFLOW-TX-1001';

-- 2. Detect duplicate transaction processing (idempotency / double-submit check)
SELECT
    idempotency_key,
    COUNT(*) AS occurrence_count
FROM orders
GROUP BY idempotency_key
HAVING COUNT(*) > 1;

-- 3. Post-rejection verification: confirm failed/unauthorized attempt created 0 records
SELECT COUNT(*) AS unauthorized_records
FROM orders
WHERE user_id = 9999
  AND status = 'COMPLETED';

-- 4. Find the 3rd highest distinct transaction amount (tie-safe with DENSE_RANK)
SELECT DISTINCT amount
FROM (
    SELECT amount, DENSE_RANK() OVER (ORDER BY amount DESC) AS rnk
    FROM orders
) ranked
WHERE rnk = 3;
'@ | Set-Content -Path "sql\integrity_checks.sql" -Encoding UTF8

