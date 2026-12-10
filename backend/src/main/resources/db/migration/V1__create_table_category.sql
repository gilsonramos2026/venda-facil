CREATE TABLE tb_category (
    id BIGSERIAL PRIMARY KEY,
    category_id VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL UNIQUE,
    description VARCHAR(500),
    bg_color VARCHAR(20),
    img_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL
);
