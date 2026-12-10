-- Row checks from lab 7. Install only missing constraints on startup.
DO $$
DECLARE
    rule record;
BEGIN
    FOR rule IN
        SELECT * FROM (VALUES
            ('products', 'products_warranty_months_check', 'warranty_months >= 0'),
            ('products', 'products_weight_check', 'weight > 0'),
            ('stocks', 'stocks_quantity_check', 'quantity >= 0'),
            ('stocks', 'stocks_reserved_check', 'reserved BETWEEN 0 AND quantity'),
            ('prices', 'prices_price_check', 'price > 0'),
            ('prices', 'prices_discount_check', 'discount BETWEEN 0 AND 100'),
            ('prices', 'prices_dates_check', 'date_to >= date_from'),
            ('orders', 'orders_pay_until_check', 'pay_until > created_at'),
            ('order_items', 'order_items_quantity_check', 'quantity > 0'),
            ('payments', 'payments_amount_check', 'amount > 0'),
            ('payments', 'payments_status_check', $status$status IN ('Успешно', 'Отклонено', 'Возврат')$status$),
            ('deliveries', 'deliveries_cost_check', 'cost >= 0'),
            ('deliveries', 'deliveries_dates_check', 'delivered_at >= sent_at')
        ) AS checks(table_name, constraint_name, expression)
    LOOP
        IF NOT EXISTS (
            SELECT 1 FROM pg_constraint
            WHERE conrelid = rule.table_name::regclass AND conname = rule.constraint_name
        ) THEN
            EXECUTE format('ALTER TABLE %I ADD CONSTRAINT %I CHECK (%s)',
                rule.table_name, rule.constraint_name, rule.expression);
        END IF;
    END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION check_order_item_price() RETURNS trigger AS $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM prices AS p
        JOIN orders AS o ON o.id = NEW.order_id
        WHERE p.id = NEW.price_id AND p.product_id = NEW.product_id
          AND p.date_from <= o.created_at::date
          AND (p.date_to IS NULL OR p.date_to >= o.created_at::date)
    ) THEN
        RAISE EXCEPTION 'Цена не относится к товару или не действует на дату заказа';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_order_item_price
BEFORE INSERT OR UPDATE ON order_items
FOR EACH ROW EXECUTE FUNCTION check_order_item_price();

CREATE OR REPLACE FUNCTION check_payment_time() RETURNS trigger AS $$
BEGIN
    IF NEW.status = 'Успешно' AND NOT EXISTS (
        SELECT 1 FROM orders
        WHERE id = NEW.order_id AND NEW.paid_at > created_at AND NEW.paid_at <= pay_until
    ) THEN
        RAISE EXCEPTION 'Время успешной оплаты вне срока оплаты заказа';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_payment_time
BEFORE INSERT OR UPDATE ON payments
FOR EACH ROW EXECUTE FUNCTION check_payment_time();

CREATE OR REPLACE FUNCTION check_delivery_time() RETURNS trigger AS $$
DECLARE
    last_paid_at timestamptz;
BEGIN
    IF NEW.sent_at IS NOT NULL THEN
        SELECT MAX(paid_at) INTO last_paid_at
        FROM payments WHERE order_id = NEW.order_id AND status = 'Успешно';
        IF last_paid_at IS NULL OR NEW.sent_at <= last_paid_at THEN
            RAISE EXCEPTION 'Отправка возможна только после успешной оплаты';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER trg_delivery_time
BEFORE INSERT OR UPDATE ON deliveries
FOR EACH ROW EXECUTE FUNCTION check_delivery_time();

CREATE OR REPLACE VIEW order_item_cost AS
SELECT oi.order_id, oi.product_id, p.name AS product_name, oi.quantity, pr.price, pr.discount,
       ROUND(oi.quantity * pr.price * (1 - pr.discount / 100), 2) AS cost
FROM order_items AS oi
JOIN products AS p ON p.id = oi.product_id
JOIN prices AS pr ON pr.id = oi.price_id;

CREATE OR REPLACE VIEW order_total AS
SELECT order_id, SUM(cost) AS total
FROM order_item_cost
GROUP BY order_id;
