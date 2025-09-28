-- Complete Jewelry Store Setup
-- This migration creates the entire jewelry store schema and populates it with sample data

-- Drop existing tables if they exist (for clean migration)
DROP TABLE IF EXISTS add_ons CASCADE;
DROP TABLE IF EXISTS variations CASCADE;
DROP TABLE IF EXISTS menu_items CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS payment_methods CASCADE;
DROP TABLE IF EXISTS site_settings CASCADE;
DROP TABLE IF EXISTS jewelry_specifications CASCADE;
DROP TABLE IF EXISTS jewelry_variants CASCADE;
DROP TABLE IF EXISTS jewelry_products CASCADE;
DROP TABLE IF EXISTS shipping_options CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Create categories table
CREATE TABLE categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT,
  sort_order INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create jewelry_products table
CREATE TABLE jewelry_products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  base_price DECIMAL(10,2) NOT NULL,
  category TEXT NOT NULL REFERENCES categories(id),
  featured BOOLEAN DEFAULT false,
  available BOOLEAN DEFAULT true,
  image_url TEXT,
  images TEXT[], -- Array of image URLs
  materials TEXT[], -- Array of materials
  dimensions JSONB, -- Store dimensions as JSON
  weight TEXT,
  discount_price DECIMAL(10,2),
  discount_start_date TIMESTAMP WITH TIME ZONE,
  discount_end_date TIMESTAMP WITH TIME ZONE,
  discount_active BOOLEAN DEFAULT false,
  stock INTEGER DEFAULT 0,
  sku TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create jewelry_variants table
CREATE TABLE jewelry_variants (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES jewelry_products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  color TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create jewelry_specifications table
CREATE TABLE jewelry_specifications (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES jewelry_products(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  value TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('material', 'size', 'feature', 'other')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create payment_methods table
CREATE TABLE payment_methods (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  account_number TEXT NOT NULL,
  account_name TEXT NOT NULL,
  qr_code_url TEXT NOT NULL,
  active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create shipping_options table
CREATE TABLE shipping_options (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  estimated_days TEXT NOT NULL,
  available BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create users table (for customer accounts)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  phone TEXT,
  address JSONB, -- Store address as JSON
  favorites TEXT[], -- Array of product IDs
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  items JSONB NOT NULL, -- Store cart items as JSON
  total_price DECIMAL(10,2) NOT NULL,
  shipping_address JSONB NOT NULL,
  payment_method_id TEXT REFERENCES payment_methods(id),
  shipping_option_id TEXT REFERENCES shipping_options(id),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  tracking_number TEXT,
  notes TEXT,
  order_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create site_settings table
CREATE TABLE site_settings (
  id TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('text', 'image', 'boolean', 'number')),
  description TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_jewelry_products_category ON jewelry_products(category);
CREATE INDEX idx_jewelry_products_featured ON jewelry_products(featured);
CREATE INDEX idx_jewelry_products_available ON jewelry_products(available);
CREATE INDEX idx_jewelry_variants_product_id ON jewelry_variants(product_id);
CREATE INDEX idx_jewelry_specifications_product_id ON jewelry_specifications(product_id);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_order_date ON orders(order_date);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_jewelry_products_updated_at BEFORE UPDATE ON jewelry_products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_payment_methods_updated_at BEFORE UPDATE ON payment_methods FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_shipping_options_updated_at BEFORE UPDATE ON shipping_options FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_site_settings_updated_at BEFORE UPDATE ON site_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ==============================================
-- INSERT SAMPLE DATA
-- ==============================================

-- Insert categories
INSERT INTO categories (id, name, icon, description, sort_order, active) VALUES
('clover-sets', 'Clover Sets', '🍀', 'Complete clover-themed jewelry sets', 1, true),
('necklaces', 'Necklaces', '📿', 'Beautiful clover necklaces', 2, true),
('bracelets', 'Bracelets', '💎', 'Elegant clover bracelets', 3, true),
('rings', 'Rings', '💍', 'Stylish clover rings', 4, true),
('earrings', 'Earrings', '✨', 'Charming clover earrings', 5, true);

-- Insert jewelry products
INSERT INTO jewelry_products (id, name, description, base_price, category, featured, available, image_url, images, materials, dimensions, weight, stock, sku) VALUES
('clover-set-green', 'Clover Set - Green', 'Complete clover-themed jewelry set featuring necklace and bracelet in beautiful green. Made with 925 original silver with adjustable lengths and sizes.', 2500.00, 'clover-sets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', 
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop', 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Green Clover Charm'], 
 '{"length": "40-45cm", "width": "2cm", "height": "1.5cm"}', 
 '15g', 50, 'CS-GRN-001'),

('clover-set-pink', 'Clover Set - Pink', 'Elegant pink clover jewelry set with necklace and bracelet. Premium 925 silver with delicate pink accents and adjustable sizing.', 2500.00, 'clover-sets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Pink Clover Charm'],
 '{"length": "40-45cm", "width": "2cm", "height": "1.5cm"}',
 '15g', 45, 'CS-PNK-001'),

('clover-set-red', 'Clover Set - Red', 'Bold red clover jewelry set featuring vibrant red accents on 925 silver. Perfect for making a statement.', 2500.00, 'clover-sets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Red Clover Charm'],
 '{"length": "40-45cm", "width": "2cm", "height": "1.5cm"}',
 '15g', 40, 'CS-RED-001'),

('clover-set-gold', 'Clover Set - Gold', 'Luxurious gold clover jewelry set with premium gold plating on 925 silver base. Timeless elegance.', 2800.00, 'clover-sets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Gold Plated', 'Gold Clover Charm'],
 '{"length": "40-45cm", "width": "2cm", "height": "1.5cm"}',
 '16g', 35, 'CS-GLD-001'),

('clover-set-black', 'Clover Set - Black', 'Sophisticated black clover jewelry set with sleek black accents. Modern and elegant design.', 2500.00, 'clover-sets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Black Clover Charm'],
 '{"length": "40-45cm", "width": "2cm", "height": "1.5cm"}',
 '15g', 38, 'CS-BLK-001'),

('clover-set-silver', 'Clover Set - Silver', 'Classic silver clover jewelry set with pure silver finish. Timeless and versatile.', 2300.00, 'clover-sets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Silver Clover Charm'],
 '{"length": "40-45cm", "width": "2cm", "height": "1.5cm"}',
 '15g', 42, 'CS-SLV-001'),

('clover-necklace-gold', 'Clover Necklace - Gold', 'Stunning gold clover necklace with adjustable chain length. Perfect centerpiece for any outfit.', 1800.00, 'necklaces', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver', 'Gold Plated'],
 '{"length": "40-45cm", "width": "2cm", "height": "2cm"}',
 '12g', 30, 'CN-GLD-001'),

('clover-bracelet-silver', 'Clover Bracelet - Silver', 'Elegant silver clover bracelet with adjustable sizing. Comfortable and stylish for everyday wear.', 1200.00, 'bracelets', true, true, 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop',
 ARRAY['https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=400&h=400&fit=crop'],
 ARRAY['925 Original Silver'],
 '{"length": "16-20cm", "width": "1.5cm", "height": "1cm"}',
 '8g', 25, 'CB-SLV-001');

-- Insert jewelry variants
INSERT INTO jewelry_variants (id, product_id, name, color, price, stock, available) VALUES
('var-green', 'clover-set-green', 'Green Clover', '#2E7D32', 0.00, 50, true),
('var-pink', 'clover-set-pink', 'Pink Clover', '#F06292', 0.00, 45, true),
('var-red', 'clover-set-red', 'Red Clover', '#D32F2F', 0.00, 40, true),
('var-gold', 'clover-set-gold', 'Gold Clover', '#F9A825', 300.00, 35, true),
('var-black', 'clover-set-black', 'Black Clover', '#212121', 0.00, 38, true),
('var-silver', 'clover-set-silver', 'Silver Clover', '#B0BEC5', -200.00, 42, true),
('var-gold-neck', 'clover-necklace-gold', 'Gold Finish', '#F9A825', 0.00, 30, true),
('var-silver-brace', 'clover-bracelet-silver', 'Silver Finish', '#B0BEC5', 0.00, 25, true);

-- Insert jewelry specifications
INSERT INTO jewelry_specifications (id, product_id, name, value, type) VALUES
('spec-green-1', 'clover-set-green', 'Material', '925 Original Silver', 'material'),
('spec-green-2', 'clover-set-green', 'Chain Length', 'Adjustable 40-45cm', 'size'),
('spec-green-3', 'clover-set-green', 'Closure', 'Lobster Clasp', 'feature'),
('spec-green-4', 'clover-set-green', 'Care Instructions', 'Clean with soft cloth, avoid chemicals', 'other'),

('spec-pink-1', 'clover-set-pink', 'Material', '925 Original Silver', 'material'),
('spec-pink-2', 'clover-set-pink', 'Chain Length', 'Adjustable 40-45cm', 'size'),
('spec-pink-3', 'clover-set-pink', 'Closure', 'Lobster Clasp', 'feature'),
('spec-pink-4', 'clover-set-pink', 'Care Instructions', 'Clean with soft cloth, avoid chemicals', 'other'),

('spec-red-1', 'clover-set-red', 'Material', '925 Original Silver', 'material'),
('spec-red-2', 'clover-set-red', 'Chain Length', 'Adjustable 40-45cm', 'size'),
('spec-red-3', 'clover-set-red', 'Closure', 'Lobster Clasp', 'feature'),
('spec-red-4', 'clover-set-red', 'Care Instructions', 'Clean with soft cloth, avoid chemicals', 'other'),

('spec-gold-1', 'clover-set-gold', 'Material', '925 Original Silver with Gold Plating', 'material'),
('spec-gold-2', 'clover-set-gold', 'Chain Length', 'Adjustable 40-45cm', 'size'),
('spec-gold-3', 'clover-set-gold', 'Closure', 'Lobster Clasp', 'feature'),
('spec-gold-4', 'clover-set-gold', 'Care Instructions', 'Clean with soft cloth, avoid chemicals', 'other'),

('spec-black-1', 'clover-set-black', 'Material', '925 Original Silver', 'material'),
('spec-black-2', 'clover-set-black', 'Chain Length', 'Adjustable 40-45cm', 'size'),
('spec-black-3', 'clover-set-black', 'Closure', 'Lobster Clasp', 'feature'),
('spec-black-4', 'clover-set-black', 'Care Instructions', 'Clean with soft cloth, avoid chemicals', 'other'),

('spec-silver-1', 'clover-set-silver', 'Material', '925 Original Silver', 'material'),
('spec-silver-2', 'clover-set-silver', 'Chain Length', 'Adjustable 40-45cm', 'size'),
('spec-silver-3', 'clover-set-silver', 'Closure', 'Lobster Clasp', 'feature'),
('spec-silver-4', 'clover-set-silver', 'Care Instructions', 'Clean with soft cloth, avoid chemicals', 'other');

-- Insert payment methods
INSERT INTO payment_methods (id, name, account_number, account_name, qr_code_url, active, sort_order) VALUES
('gcash', 'GCash', '09XX XXX XXXX', 'Clover Jewelry Store', 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', true, 1),
('maya', 'Maya', '09XX XXX XXXX', 'Clover Jewelry Store', 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', true, 2),
('bank-transfer', 'Bank Transfer', '1234-5678-9012', 'Clover Jewelry Store', 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop', true, 3);

-- Insert shipping options
INSERT INTO shipping_options (id, name, description, price, estimated_days, available, sort_order) VALUES
('jt-express-ncr', 'J&T Express - NCR', 'Fast delivery within Metro Manila', 50.00, '1-2 days', true, 1),
('jt-express-provincial', 'J&T Express - Provincial', 'Delivery to provinces outside NCR', 80.00, '3-5 days', true, 2),
('lalamove-ncr', 'Lalamove - NCR', 'Same day delivery within Metro Manila', 100.00, 'Same day', true, 3),
('lalamove-provincial', 'Lalamove - Provincial', 'Express delivery to provinces', 150.00, '1-2 days', true, 4),
('pickup', 'Store Pickup', 'Pick up from our store location', 0.00, 'Same day', true, 5);

-- Insert site settings
INSERT INTO site_settings (id, value, type, description) VALUES
('site_name', 'Clover Jewelry Store', 'text', 'The name of the jewelry store'),
('site_logo', 'https://images.pexels.com/photos/978695/pexels-photo-978695.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop', 'image', 'Store logo URL'),
('site_description', 'Premium clover-themed jewelry made with 925 original silver. Beautiful designs for every occasion.', 'text', 'Store description'),
('currency', 'Philippine Peso', 'text', 'Currency name'),
('currency_code', 'PHP', 'text', 'Currency code'),
('contact_email', 'info@cloverjewelry.com', 'text', 'Contact email address'),
('contact_phone', '+63 912 345 6789', 'text', 'Contact phone number'),
('shipping_policy', 'Free shipping on orders over ₱5,000. Standard delivery 1-5 business days.', 'text', 'Shipping policy'),
('return_policy', '30-day return policy. Items must be in original condition.', 'text', 'Return policy');
