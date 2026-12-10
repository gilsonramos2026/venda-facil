CREATE TABLE IF NOT EXISTS tb_orders (
    id BIGSERIAL PRIMARY KEY,
    order_id VARCHAR(36) NOT NULL UNIQUE,
    customer_name VARCHAR(150) NOT NULL,
    payment_method VARCHAR(30) NOT NULL,
    subtotal NUMERIC(10, 2) NOT NULL,
    amount_paid NUMERIC(10, 2) NOT NULL,
    change_amount NUMERIC(10, 2) NOT NULL,
    operator_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_order_id ON tb_orders (order_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON tb_orders (created_at);

CREATE TABLE IF NOT EXISTS tb_order_items (
    id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL,
    item_id VARCHAR(36) NOT NULL,
    item_name VARCHAR(150) NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL,
    quantity INTEGER NOT NULL,
    total_price NUMERIC(10, 2) NOT NULL,
    CONSTRAINT fk_order_items_order FOREIGN KEY (order_id) REFERENCES tb_orders (id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON tb_order_items (order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_item_id ON tb_order_items (item_id);