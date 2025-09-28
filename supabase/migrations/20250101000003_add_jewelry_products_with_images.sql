-- Add jewelry products with images
-- This migration adds the specific jewelry items with realistic pricing and images

-- First, ensure we have the necessary categories
INSERT INTO categories (id, name, icon, description, sort_order, active, created_at, updated_at)
VALUES 
  ('clover-sets', 'Clover Sets', '🍀', 'Complete jewelry sets featuring clover designs', 1, true, NOW(), NOW()),
  ('necklaces', 'Necklaces', '📿', 'Elegant clover necklaces', 2, true, NOW(), NOW()),
  ('bracelets', 'Bracelets', '💍', 'Beautiful clover bracelets', 3, true, NOW(), NOW())
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  icon = EXCLUDED.icon,
  description = EXCLUDED.description,
  updated_at = NOW();

-- Add the jewelry products
INSERT INTO jewelry_products (
  id, 
  name, 
  description, 
  base_price, 
  category, 
  materials, 
  dimensions, 
  stock, 
  sku, 
  featured, 
  popular, 
  available, 
  image_url,
  created_at, 
  updated_at
) VALUES 
  (
    'green-clover-set', 
    'Green Clover Set', 
    'Beautiful clover-themed jewelry set featuring necklace and bracelet in elegant green tones. Perfect for nature lovers and those who appreciate the symbolism of good luck.',
    2499.00, 
    'clover-sets', 
    ARRAY['925 Silver', 'Green Enamel', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "bracelet_length": "18cm", "clover_size": "12mm"}',
    15, 
    'GCS-001', 
    true, 
    true, 
    true,
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'pink-clover-set', 
    'Pink Clover Set', 
    'Delicate pink clover jewelry set perfect for special occasions. Features a matching necklace and bracelet with feminine pink enamel details.',
    2499.00, 
    'clover-sets', 
    ARRAY['925 Silver', 'Pink Enamel', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "bracelet_length": "18cm", "clover_size": "12mm"}',
    12, 
    'PCS-001', 
    true, 
    true, 
    true,
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'white-clover-set', 
    'White Clover Set', 
    'Classic white clover set with pearl accents for timeless elegance. Perfect for weddings, formal events, or everyday sophistication.',
    2499.00, 
    'clover-sets', 
    ARRAY['925 Silver', 'White Pearl', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "bracelet_length": "18cm", "clover_size": "12mm"}',
    18, 
    'WCS-001', 
    true, 
    false, 
    true,
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'gold-clover-bracelet', 
    'Gold Clover Bracelet', 
    'Luxurious gold-tone clover bracelet for special occasions. Features premium gold plating over 925 silver for lasting beauty and elegance.',
    3499.00, 
    'bracelets', 
    ARRAY['925 Silver', 'Gold Plating', 'Hypoallergenic'],
    '{"bracelet_length": "18cm", "clover_size": "10mm", "adjustable": true}',
    8, 
    'GCB-001', 
    true, 
    true, 
    true,
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'gold-pearl-clover-necklace', 
    'Gold Pearl Clover Necklace', 
    'Elegant gold clover necklace with genuine pearl accents. Combines the luxury of gold with the timeless beauty of pearls.',
    1999.00, 
    'necklaces', 
    ARRAY['925 Silver', 'Gold Plating', 'Genuine Pearl', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "clover_size": "12mm", "pearl_size": "6mm"}',
    20, 
    'GPCN-001', 
    false, 
    true, 
    true,
    'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'gold-clover-necklace', 
    'Gold Clover Necklace', 
    'Sophisticated gold clover necklace with adjustable chain. Perfect for layering or wearing alone as a statement piece.',
    1999.00, 
    'necklaces', 
    ARRAY['925 Silver', 'Gold Plating', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "clover_size": "12mm", "adjustable": true}',
    25, 
    'GCN-001', 
    false, 
    true, 
    true,
    'https://images.unsplash.com/photo-1596944924616-7b384c9ab4d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'red-clover-set', 
    'Red Clover Set', 
    'Bold red clover set for making a statement. Features vibrant red enamel on 925 silver for a striking and confident look.',
    2499.00, 
    'clover-sets', 
    ARRAY['925 Silver', 'Red Enamel', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "bracelet_length": "18cm", "clover_size": "12mm"}',
    10, 
    'RCS-001', 
    true, 
    false, 
    true,
    'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'black-clover-set', 
    'Black Clover Set', 
    'Sophisticated black clover set for modern elegance. Features black rhodium plating for a contemporary and edgy look.',
    2499.00, 
    'clover-sets', 
    ARRAY['925 Silver', 'Black Rhodium', 'Hypoallergenic'],
    '{"necklace_length": "45cm", "bracelet_length": "18cm", "clover_size": "12mm"}',
    7, 
    'BCS-001', 
    true, 
    false, 
    true,
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  ),
  (
    'silver-clover-bracelet', 
    'Silver Clover Bracelet', 
    'Classic silver clover bracelet with natural shine. Features pure 925 silver with adjustable sizing for perfect fit.',
    3499.00, 
    'bracelets', 
    ARRAY['925 Silver', 'Hypoallergenic'],
    '{"bracelet_length": "18cm", "clover_size": "10mm", "adjustable": true}',
    22, 
    'SCB-001', 
    false, 
    true, 
    true,
    'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
    NOW(), 
    NOW()
  )
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  base_price = EXCLUDED.base_price,
  materials = EXCLUDED.materials,
  stock = EXCLUDED.stock,
  image_url = EXCLUDED.image_url,
  updated_at = NOW();

-- Add product variants for different sizes (if needed)
INSERT INTO jewelry_variants (
  id,
  product_id,
  name,
  price_modifier,
  available,
  created_at,
  updated_at
) VALUES 
  ('green-clover-set-small', 'green-clover-set', 'Small Size', 0.00, true, NOW(), NOW()),
  ('green-clover-set-medium', 'green-clover-set', 'Medium Size', 0.00, true, NOW(), NOW()),
  ('green-clover-set-large', 'green-clover-set', 'Large Size', 0.00, true, NOW(), NOW()),
  ('pink-clover-set-small', 'pink-clover-set', 'Small Size', 0.00, true, NOW(), NOW()),
  ('pink-clover-set-medium', 'pink-clover-set', 'Medium Size', 0.00, true, NOW(), NOW()),
  ('pink-clover-set-large', 'pink-clover-set', 'Large Size', 0.00, true, NOW(), NOW()),
  ('white-clover-set-small', 'white-clover-set', 'Small Size', 0.00, true, NOW(), NOW()),
  ('white-clover-set-medium', 'white-clover-set', 'Medium Size', 0.00, true, NOW(), NOW()),
  ('white-clover-set-large', 'white-clover-set', 'Large Size', 0.00, true, NOW(), NOW()),
  ('gold-clover-bracelet-small', 'gold-clover-bracelet', 'Small (16cm)', 0.00, true, NOW(), NOW()),
  ('gold-clover-bracelet-medium', 'gold-clover-bracelet', 'Medium (18cm)', 0.00, true, NOW(), NOW()),
  ('gold-clover-bracelet-large', 'gold-clover-bracelet', 'Large (20cm)', 0.00, true, NOW(), NOW()),
  ('gold-pearl-clover-necklace-short', 'gold-pearl-clover-necklace', 'Short (40cm)', 0.00, true, NOW(), NOW()),
  ('gold-pearl-clover-necklace-medium', 'gold-pearl-clover-necklace', 'Medium (45cm)', 0.00, true, NOW(), NOW()),
  ('gold-pearl-clover-necklace-long', 'gold-pearl-clover-necklace', 'Long (50cm)', 0.00, true, NOW(), NOW()),
  ('gold-clover-necklace-short', 'gold-clover-necklace', 'Short (40cm)', 0.00, true, NOW(), NOW()),
  ('gold-clover-necklace-medium', 'gold-clover-necklace', 'Medium (45cm)', 0.00, true, NOW(), NOW()),
  ('gold-clover-necklace-long', 'gold-clover-necklace', 'Long (50cm)', 0.00, true, NOW(), NOW()),
  ('red-clover-set-small', 'red-clover-set', 'Small Size', 0.00, true, NOW(), NOW()),
  ('red-clover-set-medium', 'red-clover-set', 'Medium Size', 0.00, true, NOW(), NOW()),
  ('red-clover-set-large', 'red-clover-set', 'Large Size', 0.00, true, NOW(), NOW()),
  ('black-clover-set-small', 'black-clover-set', 'Small Size', 0.00, true, NOW(), NOW()),
  ('black-clover-set-medium', 'black-clover-set', 'Medium Size', 0.00, true, NOW(), NOW()),
  ('black-clover-set-large', 'black-clover-set', 'Large Size', 0.00, true, NOW(), NOW()),
  ('silver-clover-bracelet-small', 'silver-clover-bracelet', 'Small (16cm)', 0.00, true, NOW(), NOW()),
  ('silver-clover-bracelet-medium', 'silver-clover-bracelet', 'Medium (18cm)', 0.00, true, NOW(), NOW()),
  ('silver-clover-bracelet-large', 'silver-clover-bracelet', 'Large (20cm)', 0.00, true, NOW(), NOW())
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  price_modifier = EXCLUDED.price_modifier,
  available = EXCLUDED.available,
  updated_at = NOW();

-- Add product specifications
INSERT INTO jewelry_specifications (
  id,
  product_id,
  specification_type,
  value,
  created_at,
  updated_at
) VALUES 
  -- Green Clover Set specifications
  ('green-clover-set-material', 'green-clover-set', 'Material', '925 Sterling Silver with Green Enamel', NOW(), NOW()),
  ('green-clover-set-care', 'green-clover-set', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('green-clover-set-warranty', 'green-clover-set', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Pink Clover Set specifications
  ('pink-clover-set-material', 'pink-clover-set', 'Material', '925 Sterling Silver with Pink Enamel', NOW(), NOW()),
  ('pink-clover-set-care', 'pink-clover-set', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('pink-clover-set-warranty', 'pink-clover-set', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- White Clover Set specifications
  ('white-clover-set-material', 'white-clover-set', 'Material', '925 Sterling Silver with White Pearl Accents', NOW(), NOW()),
  ('white-clover-set-care', 'white-clover-set', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('white-clover-set-warranty', 'white-clover-set', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Gold Clover Bracelet specifications
  ('gold-clover-bracelet-material', 'gold-clover-bracelet', 'Material', '925 Sterling Silver with Gold Plating', NOW(), NOW()),
  ('gold-clover-bracelet-care', 'gold-clover-bracelet', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('gold-clover-bracelet-warranty', 'gold-clover-bracelet', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Gold Pearl Clover Necklace specifications
  ('gold-pearl-clover-necklace-material', 'gold-pearl-clover-necklace', 'Material', '925 Sterling Silver with Gold Plating and Genuine Pearl', NOW(), NOW()),
  ('gold-pearl-clover-necklace-care', 'gold-pearl-clover-necklace', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('gold-pearl-clover-necklace-warranty', 'gold-pearl-clover-necklace', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Gold Clover Necklace specifications
  ('gold-clover-necklace-material', 'gold-clover-necklace', 'Material', '925 Sterling Silver with Gold Plating', NOW(), NOW()),
  ('gold-clover-necklace-care', 'gold-clover-necklace', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('gold-clover-necklace-warranty', 'gold-clover-necklace', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Red Clover Set specifications
  ('red-clover-set-material', 'red-clover-set', 'Material', '925 Sterling Silver with Red Enamel', NOW(), NOW()),
  ('red-clover-set-care', 'red-clover-set', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('red-clover-set-warranty', 'red-clover-set', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Black Clover Set specifications
  ('black-clover-set-material', 'black-clover-set', 'Material', '925 Sterling Silver with Black Rhodium Plating', NOW(), NOW()),
  ('black-clover-set-care', 'black-clover-set', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('black-clover-set-warranty', 'black-clover-set', 'Warranty', '1 year manufacturer warranty', NOW(), NOW()),
  
  -- Silver Clover Bracelet specifications
  ('silver-clover-bracelet-material', 'silver-clover-bracelet', 'Material', '925 Sterling Silver', NOW(), NOW()),
  ('silver-clover-bracelet-care', 'silver-clover-bracelet', 'Care Instructions', 'Clean with soft cloth, avoid chemicals and water', NOW(), NOW()),
  ('silver-clover-bracelet-warranty', 'silver-clover-bracelet', 'Warranty', '1 year manufacturer warranty', NOW(), NOW())
ON CONFLICT (id) DO UPDATE SET
  specification_type = EXCLUDED.specification_type,
  value = EXCLUDED.value,
  updated_at = NOW();

-- Update site settings for jewelry store
INSERT INTO site_settings (id, value, created_at, updated_at)
VALUES 
  ('site_name', 'Clover Jewelry Store', NOW(), NOW()),
  ('site_description', 'Handcrafted 925 Silver Jewelry with Clover Designs', NOW(), NOW()),
  ('currency', 'Philippine Peso', NOW(), NOW()),
  ('currency_code', 'PHP', NOW(), NOW()),
  ('currency_symbol', '₱', NOW(), NOW()),
  ('site_logo', '/logo.jpg', NOW(), NOW())
ON CONFLICT (id) DO UPDATE SET
  value = EXCLUDED.value,
  updated_at = NOW();
