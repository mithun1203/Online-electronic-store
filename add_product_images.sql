-- Add image URLs to products
USE DBMS;

-- Add image_url column
ALTER TABLE Product ADD COLUMN image_url VARCHAR(500) AFTER product_name;

-- Add placeholder images (these are temporary - you can replace with real product images later)
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=iPhone+15+Pro+Max' WHERE product_id = 1;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Samsung+Galaxy+S24' WHERE product_id = 2;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=MacBook+Pro+M3' WHERE product_id = 3;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Dell+XPS+15' WHERE product_id = 4;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Sony+Bravia+TV' WHERE product_id = 5;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=LG+OLED+TV' WHERE product_id = 6;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Sony+Headphones' WHERE product_id = 7;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=AirPods+Pro' WHERE product_id = 8;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Canon+EOS+R6' WHERE product_id = 9;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Sony+Alpha+A7' WHERE product_id = 10;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=PlayStation+5' WHERE product_id = 11;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Xbox+Series+X' WHERE product_id = 12;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=iPad+Pro' WHERE product_id = 13;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Galaxy+Tab+S9' WHERE product_id = 14;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Apple+Watch+9' WHERE product_id = 15;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Galaxy+Watch+6' WHERE product_id = 16;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=HP+Gaming+Laptop' WHERE product_id = 17;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Asus+ROG' WHERE product_id = 18;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Bose+QC45' WHERE product_id = 19;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=JBL+Flip+6' WHERE product_id = 20;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Logitech+Mouse' WHERE product_id = 21;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Razer+Keyboard' WHERE product_id = 22;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=Samsung+SSD' WHERE product_id = 23;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=WD+HDD' WHERE product_id = 24;
UPDATE Product SET image_url = 'https://via.placeholder.com/400x400/3b82f6/ffffff?text=TP-Link+Router' WHERE product_id = 25;

-- Verify
SELECT product_id, product_name, image_url FROM Product LIMIT 5;
