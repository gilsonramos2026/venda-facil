CREATE TABLE tb_items (
    id BIGSERIAL PRIMARY KEY,
    item_id VARCHAR(36) NOT NULL UNIQUE,
    name VARCHAR(150) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    description VARCHAR(500),
    img_url VARCHAR(500),
    category_id BIGINT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_items_category FOREIGN KEY (category_id) REFERENCES tb_category (id) ON DELETE RESTRICT
);

CREATE INDEX idx_items_category_id ON tb_items (category_id);
