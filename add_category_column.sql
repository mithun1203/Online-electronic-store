-- Add category column to Product table
USE DBMS;

-- Add the category column
ALTER TABLE Product ADD COLUMN category VARCHAR(50) AFTER brand;

-- Update existing products with appropriate categories
UPDATE Product SET category = 'Smartphones' WHERE product_name LIKE '%iPhone%' OR product_name LIKE '%Galaxy S%' OR product_name LIKE '%Phone%';
UPDATE Product SET category = 'Laptops' WHERE product_name LIKE '%MacBook%' OR product_name LIKE '%XPS%' OR product_name LIKE '%Pavilion%' OR product_name LIKE '%ROG%' OR product_name LIKE '%Laptop%';
UPDATE Product SET category = 'Televisions' WHERE product_name LIKE '%TV%' OR product_name LIKE '%Bravia%' OR product_name LIKE '%OLED%';
UPDATE Product SET category = 'Audio' WHERE product_name LIKE '%Headphones%' OR product_name LIKE '%AirPods%' OR product_name LIKE '%Speaker%' OR product_name LIKE '%WH-%' OR product_name LIKE '%QuietComfort%' OR product_name LIKE '%Flip%';
UPDATE Product SET category = 'Cameras' WHERE product_name LIKE '%Camera%' OR product_name LIKE '%EOS%' OR product_name LIKE '%Alpha%';
UPDATE Product SET category = 'Gaming' WHERE product_name LIKE '%PlayStation%' OR product_name LIKE '%Xbox%';
UPDATE Product SET category = 'Tablets' WHERE product_name LIKE '%iPad%' OR product_name LIKE '%Tab%';
UPDATE Product SET category = 'Wearables' WHERE product_name LIKE '%Watch%';
UPDATE Product SET category = 'Accessories' WHERE product_name LIKE '%Mouse%' OR product_name LIKE '%Keyboard%';
UPDATE Product SET category = 'Storage' WHERE product_name LIKE '%SSD%' OR product_name LIKE '%HDD%' OR product_name LIKE '%Passport%';
UPDATE Product SET category = 'Networking' WHERE product_name LIKE '%Router%' OR product_name LIKE '%Archer%';

-- Verify the changes
SELECT product_id, product_name, brand, category, price FROM Product ORDER BY category, brand;

-- Check category distribution
SELECT category, COUNT(*) as product_count FROM Product GROUP BY category ORDER BY product_count DESC;
