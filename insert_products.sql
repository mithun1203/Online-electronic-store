-- Insert Sample Products into Database
USE DBMS;

-- Insert 20 Sample Electronic Products
INSERT INTO Product (product_name, brand, price, stock) VALUES
('iPhone 15 Pro Max', 'Apple', 129900.00, 50),
('Samsung Galaxy S24 Ultra', 'Samsung', 119999.00, 75),
('MacBook Pro M3 14"', 'Apple', 199900.00, 30),
('Dell XPS 15', 'Dell', 149999.00, 40),
('Sony Bravia 55" 4K TV', 'Sony', 79999.00, 25),
('LG OLED 65" C3 TV', 'LG', 159999.00, 15),
('Sony WH-1000XM5 Headphones', 'Sony', 29999.00, 100),
('AirPods Pro 2nd Gen', 'Apple', 24999.00, 150),
('Canon EOS R6 Mark II', 'Canon', 249999.00, 10),
('Sony Alpha A7 IV Camera', 'Sony', 219999.00, 12),
('PlayStation 5', 'Sony', 54999.00, 35),
('Xbox Series X', 'Microsoft', 49999.00, 40),
('iPad Pro 12.9" M2', 'Apple', 109900.00, 45),
('Samsung Galaxy Tab S9 Ultra', 'Samsung', 74999.00, 60),
('Apple Watch Series 9', 'Apple', 44900.00, 80),
('Samsung Galaxy Watch 6 Classic', 'Samsung', 29999.00, 90),
('HP Pavilion Gaming Laptop', 'HP', 84999.00, 50),
('Asus ROG Zephyrus G14', 'Asus', 179999.00, 20),
('Bose QuietComfort 45', 'Bose', 28999.00, 70),
('JBL Flip 6 Bluetooth Speaker', 'JBL', 12999.00, 120),
('Logitech MX Master 3S Mouse', 'Logitech', 8999.00, 200),
('Razer BlackWidow V4 Keyboard', 'Razer', 15999.00, 150),
('Samsung 980 Pro 1TB SSD', 'Samsung', 12999.00, 100),
('WD My Passport 4TB HDD', 'Western Digital', 9999.00, 80),
('TP-Link Archer AX73 Router', 'TP-Link', 7999.00, 60);

-- Verify insertion
SELECT COUNT(*) as 'Total Products' FROM Product;
SELECT * FROM Product LIMIT 10;
