-- PostgreSQL Schema for MonteAqui

-- Enable PostGIS for geospatial queries (radius)
CREATE EXTENSION IF NOT EXISTS postgis;

-- Enable pgcrypto for UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone_number VARCHAR(20),
    role VARCHAR(50) NOT NULL CHECK (role IN ('customer', 'admin', 'pizzeria')),
    reward_points INTEGER DEFAULT 0,
    referral_code VARCHAR(50) UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Addresses
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    street VARCHAR(255) NOT NULL,
    number VARCHAR(50) NOT NULL,
    neighborhood VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(20) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    is_favorite BOOLEAN DEFAULT false,
    -- Geometry column for fast geospatial queries
    location GEOGRAPHY(POINT, 4326) GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography) STORED
);

-- Pizzerias
CREATE TABLE pizzerias (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID NOT NULL REFERENCES users(id),
    name VARCHAR(255) NOT NULL,
    description TEXT,
    logo_url VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    plan_type VARCHAR(50) DEFAULT 'basic',
    commission_rate DECIMAL(5,2) DEFAULT 0.0,
    latitude FLOAT,
    longitude FLOAT,
    location GEOGRAPHY(POINT, 4326) GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)::geography) STORED
);

-- DeliverySettings
CREATE TABLE delivery_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pizzeria_id UUID NOT NULL UNIQUE REFERENCES pizzerias(id) ON DELETE CASCADE,
    max_radius_km FLOAT NOT NULL DEFAULT 5.0,
    base_fee DECIMAL(10,2) DEFAULT 0.0,
    fee_per_km DECIMAL(10,2) DEFAULT 0.0
);

-- Ingredients
CREATE TABLE ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pizzeria_id UUID NOT NULL REFERENCES pizzerias(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- e.g., 'base', 'cheese', 'meat', 'veg', 'sauce'
    unit_price DECIMAL(10,2) NOT NULL DEFAULT 0.0,
    max_quantity_allowed INTEGER DEFAULT 1,
    is_available BOOLEAN DEFAULT true
);

-- SavedPizzas
CREATE TABLE saved_pizzas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    custom_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SavedPizzaIngredients
CREATE TABLE saved_pizza_ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    saved_pizza_id UUID NOT NULL REFERENCES saved_pizzas(id) ON DELETE CASCADE,
    ingredient_id UUID NOT NULL REFERENCES ingredients(id),
    quantity INTEGER NOT NULL DEFAULT 1
);

-- Orders
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id),
    pizzeria_id UUID NOT NULL REFERENCES pizzerias(id),
    address_id UUID NOT NULL REFERENCES addresses(id),
    status VARCHAR(50) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'preparing', 'dispatch', 'delivered', 'canceled')),
    items_total_price DECIMAL(10,2) NOT NULL DEFAULT 0.0,
    delivery_fee DECIMAL(10,2) NOT NULL DEFAULT 0.0,
    discount_applied DECIMAL(10,2) NOT NULL DEFAULT 0.0,
    final_total_price DECIMAL(10,2) NOT NULL DEFAULT 0.0,
    payment_method VARCHAR(50),
    delivery_token_code VARCHAR(10),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- OrderItems
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    item_type VARCHAR(50) NOT NULL DEFAULT 'custom_pizza', -- custom_pizza, drink, etc
    quantity INTEGER NOT NULL DEFAULT 1,
    base_price DECIMAL(10,2) NOT NULL DEFAULT 0.0
);

-- OrderItemIngredients
CREATE TABLE order_item_ingredients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_item_id UUID NOT NULL REFERENCES order_items(id) ON DELETE CASCADE,
    ingredient_id UUID NOT NULL REFERENCES ingredients(id),
    quantity INTEGER NOT NULL DEFAULT 1,
    calculated_price DECIMAL(10,2) NOT NULL DEFAULT 0.0
);

-- Coupons
CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL,
    discount_value DECIMAL(10,2),
    is_free_delivery BOOLEAN DEFAULT false,
    max_uses INTEGER,
    used_count INTEGER DEFAULT 0,
    expires_at TIMESTAMP WITH TIME ZONE
);

-- Reviews
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID NOT NULL UNIQUE REFERENCES orders(id),
    user_id UUID NOT NULL REFERENCES users(id),
    pizzeria_id UUID NOT NULL REFERENCES pizzerias(id),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    review_photo_url VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Favorites
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    entity_type VARCHAR(50) NOT NULL CHECK (entity_type IN ('pizzeria', 'address')),
    entity_id UUID NOT NULL,
    UNIQUE(user_id, entity_type, entity_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_addresses_location ON addresses USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_pizzerias_location ON pizzerias USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_pizzeria_id ON orders(pizzeria_id);
