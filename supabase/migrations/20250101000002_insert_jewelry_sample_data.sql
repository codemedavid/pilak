-- Insert sample data for jewelry store

-- Ensure description column exists in categories table
ALTER TABLE categories ADD COLUMN IF NOT EXISTS description TEXT;

-- Insert categories
INSERT INTO categories (id, name, icon, description, sort_order, active) VALUES
('clover-sets', 'Clover Sets', '🍀', 'Complete clover-themed jewelry sets', 1, true),
('necklaces', 'Necklaces', '📿', 'Beautiful clover necklaces', 2, true),
('bracelets', 'Bracelets', '💎', 'Elegant clover bracelets', 3, true),
('rings', 'Rings', '💍', 'Stylish clover rings', 4, true),
('earrings', 'Earrings', '✨', 'Charming clover earrings', 5, true);

-- Ensure all required columns exist in jewelry_products table
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS featured BOOLEAN DEFAULT false;
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS images TEXT[];
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS materials TEXT[];
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS dimensions JSONB;
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS weight TEXT;
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS stock INTEGER DEFAULT 0;
ALTER TABLE jewelry_products ADD COLUMN IF NOT EXISTS sku TEXT;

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

-- Ensure all required columns exist in jewelry_variants table
ALTER TABLE jewelry_variants ADD COLUMN IF NOT EXISTS color TEXT;
ALTER TABLE jewelry_variants ADD COLUMN IF NOT EXISTS stock INTEGER DEFAULT 0;
ALTER TABLE jewelry_variants ADD COLUMN IF NOT EXISTS available BOOLEAN DEFAULT true;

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

-- Ensure all required columns exist in jewelry_specifications table
ALTER TABLE jewelry_specifications ADD COLUMN IF NOT EXISTS type TEXT;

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

-- Ensure all required columns exist in shipping_options table
ALTER TABLE shipping_options ADD COLUMN IF NOT EXISTS description TEXT;
ALTER TABLE shipping_options ADD COLUMN IF NOT EXISTS estimated_days TEXT;
ALTER TABLE shipping_options ADD COLUMN IF NOT EXISTS available BOOLEAN DEFAULT true;
ALTER TABLE shipping_options ADD COLUMN IF NOT EXISTS sort_order INTEGER DEFAULT 0;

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
