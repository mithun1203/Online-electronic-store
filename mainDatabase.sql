-- ===========================================
-- ELECTRONICS STORE DATABASE - COMPLETE SETUP
-- ===========================================
-- Database: DBMS
-- Created: October 14, 2025
-- Description: Complete database schema with tables, triggers, procedures, and functions
-- ===========================================

-- Create and use database
CREATE DATABASE IF NOT EXISTS DBMS;
USE DBMS;

-- ===========================================
-- DROP EXISTING OBJECTS (Optional - for clean setup)
-- ===========================================

-- Drop triggers
DROP TRIGGER IF EXISTS trg_reduce_stock;
DROP TRIGGER IF EXISTS trg_update_shipment_status;
DROP TRIGGER IF EXISTS trg_prevent_delete_customer;

-- Drop procedures
DROP PROCEDURE IF EXISTS place_order;
DROP PROCEDURE IF EXISTS update_order_status;

-- Drop functions
DROP FUNCTION IF EXISTS get_total_orders;
DROP FUNCTION IF EXISTS calculate_discount;

-- Drop tables (in correct order due to foreign keys)
DROP TABLE IF EXISTS Customer_Phone;
DROP TABLE IF EXISTS Shipment;
DROP TABLE IF EXISTS Payment;
DROP TABLE IF EXISTS Order_Includes;
DROP TABLE IF EXISTS Orders;
DROP TABLE IF EXISTS Cart_Contains;
DROP TABLE IF EXISTS Cart;
DROP TABLE IF EXISTS Product;
DROP TABLE IF EXISTS Admin;
DROP TABLE IF EXISTS Customer;

-- ===========================================
-- TABLE CREATION
-- ===========================================

-- Customer Table
CREATE TABLE Customer (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    fname VARCHAR(50) NOT NULL,
    lname VARCHAR(50) NOT NULL,
    street VARCHAR(100) NOT NULL,
    city VARCHAR(50) NOT NULL,
    state VARCHAR(50) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    phone_no VARCHAR(15) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Customer Phone (Multi-valued attribute)
CREATE TABLE Customer_Phone (
    customer_id INT NOT NULL,
    phone_no VARCHAR(15) NOT NULL,
    PRIMARY KEY (customer_id, phone_no),
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
);

-- Admin Table
CREATE TABLE Admin (
    admin_id INT AUTO_INCREMENT PRIMARY KEY,
    fname VARCHAR(50) NOT NULL,
    lname VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    role VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone_no VARCHAR(15) NOT NULL
);

-- Product Table
CREATE TABLE Product (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    image_url VARCHAR(500),
    description TEXT,
    brand VARCHAR(50) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL
);

-- Cart Table
CREATE TABLE Cart (
    cart_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT NOT NULL,
    added_date DATE NOT NULL,
    sub_total DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id)
);

-- Cart Contains (Junction Table)
CREATE TABLE Cart_Contains (
    cart_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    PRIMARY KEY (cart_id, product_id),
    FOREIGN KEY (cart_id) REFERENCES Cart(cart_id),
    FOREIGN KEY (product_id) REFERENCES Product(product_id)
);

-- Orders Table
CREATE TABLE Orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    order_date DATE NOT NULL,
    street VARCHAR(100) NOT NULL,
    city VARCHAR(50) NOT NULL,
    state VARCHAR(50) NOT NULL,
    pincode VARCHAR(10) NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    discount DECIMAL(10,2) DEFAULT 0,
    status VARCHAR(20) NOT NULL,
    customer_id INT NOT NULL,
    admin_id INT NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id),
    FOREIGN KEY (admin_id) REFERENCES Admin(admin_id)
);

-- Order Includes (Junction Table)
CREATE TABLE Order_Includes (
    order_id INT NOT NULL,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    PRIMARY KEY (order_id, product_id),
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (product_id) REFERENCES Product(product_id)
);

-- Payment Table
CREATE TABLE Payment (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    payment_date DATE NOT NULL,
    method VARCHAR(50) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id)
);

-- Shipment Table
CREATE TABLE Shipment (
    shipment_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    dispatch_date DATE NOT NULL,
    courier VARCHAR(50) NOT NULL,
    tracking_no VARCHAR(50) UNIQUE NOT NULL,
    estimated_delivery_date DATE NOT NULL,
    status VARCHAR(20) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES Orders(order_id)
);

-- ===========================================
-- TRIGGERS
-- ===========================================

-- Trigger 1: Reduce stock when order is placed
DELIMITER $$

CREATE TRIGGER trg_reduce_stock
AFTER INSERT ON Order_Includes
FOR EACH ROW
BEGIN 
    UPDATE Product
    SET stock = stock - NEW.quantity
    WHERE product_id = NEW.product_id;
END $$

DELIMITER ;

-- Trigger 2: Update shipment status when order status changes
DELIMITER $$

CREATE TRIGGER trg_update_shipment_status
AFTER UPDATE ON Orders
FOR EACH ROW
BEGIN
    UPDATE Shipment
    SET status = NEW.status
    WHERE order_id = NEW.order_id;
END $$

DELIMITER ;

-- Trigger 3: Prevent deleting customer with existing orders
DELIMITER $$

CREATE TRIGGER trg_prevent_delete_customer
BEFORE DELETE ON Customer
FOR EACH ROW
BEGIN
    IF EXISTS (SELECT 1 FROM Orders WHERE customer_id = OLD.customer_id) THEN 
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cannot delete customer with existing orders';
    END IF;
END $$

DELIMITER ;

-- ===========================================
-- STORED PROCEDURES
-- ===========================================

-- Procedure 1: Place Order
DELIMITER $$

CREATE PROCEDURE place_order(
    IN p_customer_id INT,
    IN p_admin_id INT,
    IN p_total_amount DECIMAL(10,2),
    IN p_status VARCHAR(20),
    IN p_street VARCHAR(100),
    IN p_city VARCHAR(50),
    IN p_state VARCHAR(50),
    IN p_pincode VARCHAR(10)
)
BEGIN
    INSERT INTO Orders(order_date, street, city, state, pincode, total_amount, discount, status, customer_id, admin_id)
    VALUES (CURDATE(), p_street, p_city, p_state, p_pincode, p_total_amount, 0, p_status, p_customer_id, p_admin_id);
END $$

DELIMITER ;

-- Procedure 2: Update Order Status
DELIMITER $$

CREATE PROCEDURE update_order_status(
    IN p_order_id INT,
    IN p_new_status VARCHAR(20)
)
BEGIN 
    UPDATE Orders
    SET status = p_new_status
    WHERE order_id = p_order_id;
END $$

DELIMITER ;

-- ===========================================
-- FUNCTIONS
-- ===========================================

-- Function 1: Get Total Orders for a Customer
DELIMITER $$

CREATE FUNCTION get_total_orders(p_customer_id INT)
RETURNS INT
DETERMINISTIC
BEGIN 
    DECLARE total_orders INT;
    SELECT COUNT(*) INTO total_orders
    FROM Orders
    WHERE customer_id = p_customer_id;
    RETURN total_orders;
END $$

DELIMITER ;

-- Function 2: Calculate Discount
DELIMITER $$

CREATE FUNCTION calculate_discount(
    p_price DECIMAL(10, 2), 
    p_discount DECIMAL(10, 2)
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_price - (p_price * p_discount / 100);
END $$

DELIMITER ;

-- ===========================================
-- SAMPLE DATA INSERTION
-- ===========================================

-- Insert Admin Account (password: "admin" - hashed with bcrypt)
INSERT INTO Admin (fname, lname, email, role, password, phone_no)
VALUES ('Site', 'Admin', 'admin@gmail.com', 'admin', 
        '$2b$10$0a9QEYrpHV.9kPCR0sjRo.RsEIFHzVa7Gsb7JmQIV7Vaff6OfCRCm', 
        '9999999999');

-- Insert Products
INSERT INTO Product (product_name, image_url, description, brand, category, price, stock) VALUES
('iPhone 15 Pro Max', 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-15-pro-max-natural-titanium-select?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1692927173226', 'Latest iPhone with A17 Pro chip and titanium design', 'Apple', 'Smartphones', 129900.00, 50),
('Samsung Galaxy S24 Ultra', 'https://images.samsung.com/is/image/samsung/p6pim/in/sm-s928bzkdins/gallery/in-galaxy-s24-ultra-sm-s928bzkdins-thumb-538212312?$400_400_PNG$', 'Flagship Android smartphone with S Pen', 'Samsung', 'Smartphones', 119999.00, 75),
('MacBook Pro M3 14"', 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1697303740676', 'Powerful laptop with M3 chip for professionals', 'Apple', 'Laptops', 199900.00, 30),
('Dell XPS 15', 'https://i.dell.com/sites/csimages/Master_Imagery/all/xps-15-9530-laptop-campaign-hero-504x350-ng.psd', 'Premium Windows laptop with stunning display', 'Dell', 'Laptops', 149999.00, 40),
('Sony Bravia 55" 4K TV', 'https://www.sony.co.in/image/5d2a2d326f8f1d8e6f8f1d8e6f8f1d8e?fmt=pjpeg&wid=400&hei=400', '4K HDR smart TV with exceptional picture quality', 'Sony', 'Televisions', 79999.00, 25),
('LG OLED 65" C3 TV', 'https://www.lg.com/in/images/tvs/md07504618/gallery/desktop-01.jpg', 'Premium OLED TV with perfect blacks', 'LG', 'Televisions', 159999.00, 15),
('Sony WH-1000XM5 Headphones', 'https://m.media-amazon.com/images/I/61xHNY7ecVL._AC_SL400_.jpg', 'Industry-leading noise cancelling headphones', 'Sony', 'Audio', 29999.00, 100),
('AirPods Pro 2nd Gen', 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1660803972362', 'Active noise cancellation with spatial audio', 'Apple', 'Audio', 24999.00, 150),
('Canon EOS R6 Mark II', 'https://www.canon.co.uk/media/EOS_R6_Mark_II_400x400_tcm14-1988577.png', 'Professional mirrorless camera', 'Canon', 'Cameras', 249999.00, 10),
('Sony Alpha A7 IV Camera', 'https://www.sony.co.uk/image/5d2a2d326f8f1d8e6f8f1d8e6f8f1d8e?fmt=pjpeg&wid=400&hei=400', 'Full-frame mirrorless camera for creators', 'Sony', 'Cameras', 219999.00, 12),
('PlayStation 5', 'https://media.direct.playstation.com/is/image/sierialto/ps5-product-thumbnail-01-en-21sep21?$400px$', 'Next-gen gaming console', 'Sony', 'Gaming', 54999.00, 35),
('Xbox Series X', 'https://compass-ssl.xbox.com/assets/7d/2d/7d2d7e2c-2e2e-4e2e-8e2e-2e2e2e2e2e2e.jpg?n=Xbox-Series-X_400x400.jpg', 'Powerful gaming console with 4K gaming', 'Microsoft', 'Gaming', 49999.00, 40),
('iPad Pro 12.9" M2', 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-pro-12-select-wifi-spacegray-202104?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1617068530000', 'Pro tablet with M2 chip and Liquid Retina display', 'Apple', 'Tablets', 109900.00, 45),
('Samsung Galaxy Tab S9 Ultra', 'https://images.samsung.com/is/image/samsung/p6pim/in/sm-x910nzaain/gallery/in-galaxy-tab-s9-ultra-sm-x910nzaain-thumb-538212312?$400_400_PNG$', 'Large premium Android tablet', 'Samsung', 'Tablets', 74999.00, 60),
('Apple Watch Series 9', 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/watch-series9-alum-silver-nc-9up_VW_34FR_WF_CO?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1692933390046', 'Advanced smartwatch with health tracking', 'Apple', 'Wearables', 44900.00, 80),
('Samsung Galaxy Watch 6 Classic', 'https://images.samsung.com/is/image/samsung/p6pim/in/sm-r960nzaain/gallery/in-galaxy-watch6-classic-sm-r960nzaain-thumb-538212312?$400_400_PNG$', 'Premium smartwatch with rotating bezel', 'Samsung', 'Wearables', 29999.00, 90),
('HP Pavilion Gaming Laptop', 'https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08067836.png', 'Affordable gaming laptop with RTX graphics', 'HP', 'Laptops', 84999.00, 50),
('Asus ROG Zephyrus G14', 'https://dlcdnwebimgs.asus.com/gain/6d85c7b9-3d06-4f2a-b5c6-8f1c9f8b0b2b/w400', 'Compact powerful gaming laptop', 'Asus', 'Laptops', 179999.00, 20),
('Bose QuietComfort 45', 'https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc45/product_silo_images/QC45_PDP_Ecom-Gallery-B03_400x400.png', 'Premium noise cancelling headphones', 'Bose', 'Audio', 28999.00, 70),
('JBL Flip 6 Bluetooth Speaker', 'https://media.jbl.com/charge-5/Chase5_Hero_Orange_400x400.png', 'Portable waterproof Bluetooth speaker', 'JBL', 'Audio', 12999.00, 120),
('Logitech MX Master 3S Mouse', 'https://resource.logitech.com/w_400,h_400,c_limit,q_auto,f_auto,dpr_1.0/d_transparent.gif/content/dam/logitech/en/products/mice/mx-master-3s/mx-master-3s-mouse-top-view-graphite.png', 'Ergonomic wireless mouse for productivity', 'Logitech', 'Accessories', 8999.00, 200),
('Razer BlackWidow V4 Keyboard', 'https://dl.razerzone.com/src/Ouroboros/400x400/razer-blackwidow-v3-pro-400x400.png', 'Mechanical gaming keyboard with RGB', 'Razer', 'Accessories', 15999.00, 150),
('Samsung 980 Pro 1TB SSD', 'https://images.samsung.com/is/image/samsung/p6pim/in/mu-pc1t0b-am/gallery/in-t7-touch-portable-ssd-mu-pc1t0b-am-thumb-538212312?$400_400_PNG$', 'High-speed NVMe SSD for storage', 'Samsung', 'Storage', 12999.00, 100),
('WD My Passport 4TB HDD', 'https://www.westerndigital.com/content/dam/store/en-us/assets/products/internal-storage/wd-red-hdd/wd-red-plus-4tb-400x400.png', 'Portable external hard drive', 'Western Digital', 'Storage', 9999.00, 80),
('TP-Link Archer AX73 Router', 'https://static.tp-link.com/product/ArcherAX6000_400x400.png', 'WiFi 6 router for fast internet', 'TP-Link', 'Networking', 7999.00, 60);

-- ===========================================
-- VERIFICATION QUERIES
-- ===========================================

-- Check tables created
SELECT 'Tables created successfully!' AS Status;
SHOW TABLES;

-- Check products count
SELECT COUNT(*) AS Total_Products FROM Product;

-- Check admin account
SELECT admin_id, fname, lname, email, role FROM Admin;

-- Check triggers
SELECT 'Triggers created successfully!' AS Status;
SHOW TRIGGERS;

-- Check procedures
SELECT 'Procedures created successfully!' AS Status;
SHOW PROCEDURE STATUS WHERE Db = 'DBMS';

-- Check functions
SELECT 'Functions created successfully!' AS Status;
SHOW FUNCTION STATUS WHERE Db = 'DBMS';

-- ===========================================
-- USAGE EXAMPLES
-- ===========================================

-- Example 1: Call place_order procedure
-- CALL place_order(1, 1, 25000.00, 'Pending', 'Ring-Road', 'Bangalore', 'Karnataka', '560085');

-- Example 2: Call update_order_status procedure
-- CALL update_order_status(1, 'Shipped');

-- Example 3: Use get_total_orders function
-- SELECT get_total_orders(1) AS Total_Orders;

-- Example 4: Use calculate_discount function
-- SELECT calculate_discount(10000.00, 10) AS Discounted_Price;

-- Example 5: Test trigger (insert order item to see stock reduction)
-- First insert a customer and an order, then:
-- INSERT INTO Order_Includes (order_id, product_id, quantity, price) VALUES (1, 1, 2, 129900.00);
-- Check stock: SELECT stock FROM Product WHERE product_id = 1;

-- ===========================================
-- DATABASE SETUP COMPLETE
-- ===========================================

SELECT '========================================' AS '';
SELECT 'DATABASE SETUP COMPLETE!' AS Status;
SELECT '========================================' AS '';
SELECT 'Database Name: DBMS' AS Info;
SELECT 'Total Tables: 10' AS Info;
SELECT 'Total Triggers: 3' AS Info;
SELECT 'Total Procedures: 2' AS Info;
SELECT 'Total Functions: 2' AS Info;
SELECT 'Sample Products: 25' AS Info;
SELECT 'Admin Account: admin@gmail.com (password: admin)' AS Info;
SELECT '========================================' AS '';
SELECT 'You can now start the Node.js backend server!' AS 'Next Step';
SELECT '========================================' AS '';


USE DBMS;
SELECT admin_id, fname, lname, email, role FROM Admin;

USE DBMS;

UPDATE Admin 
SET password = '$2b$10$Vear0rwqPeegDeEmWKBkUe40qI17ViWZHk8pa3HM3VvTQ8BWHsLBi'
WHERE email = 'admin@gmail.com';
USE DBMS;
UPDATE Product SET image_url = 'https://m.media-amazon.com/images/I/81UKVHM77GL._AC_SL1500_.jpg' WHERE product_id = 1;
UPDATE Product SET image_url = 'https://tse1.mm.bing.net/th/id/OIP.RCaOvi3C_QXx33EUvGht9wHaFj?pid=Api&P=0&h=220' WHERE product_id = 2;
UPDATE Product SET image_url = 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp14-spacegray-select-202310?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1697303740676' WHERE product_id = 3;
UPDATE Product SET image_url = 'https://pctech.co.in/image/cache/catalog/Laptops/DELL/dell-xps-15-9530-laptop-03-1200x900w.jpg' WHERE product_id = 4;
UPDATE Product SET image_url = 'https://tse3.mm.bing.net/th/id/OIP.En2Jb9dtIMUPfyr-ZtkQ4QHaE4?pid=Api&P=0&h=220' WHERE product_id = 5;
UPDATE Product SET image_url = 'https://tse1.mm.bing.net/th/id/OIP.bnALlS9o6gkyT5IpTkey-AHaE6?pid=Api&P=0&h=220' WHERE product_id = 6;
UPDATE Product SET image_url = 'https://tse3.mm.bing.net/th/id/OIP.2h6gB17gR4kPwxSkh3r1XQHaEK?pid=Api&P=0&h=220' WHERE product_id = 7;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIP.zYGEzAbC8iZNbItNDe0V9QHaEK?pid=Api&P=0&h=220' WHERE product_id = 8;
UPDATE Product SET image_url = 'https://tse3.mm.bing.net/th/id/OIP.MjZoik8wjEZM5-8w3pl_zAHaEK?pid=Api&P=0&h=220' WHERE product_id = 9;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIP.fin7Pq7AICxeQfpy_ndijwHaE8?pid=Api&P=0&h=220' WHERE product_id = 10;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIF.LJXnpmLVpazaxC9joMTZWg?pid=Api&P=0&h=220' WHERE product_id = 11;
UPDATE Product SET image_url = 'https://tse1.mm.bing.net/th/id/OIP.xpPo1LzXx_K5_774a1rzHQHaDp?pid=Api&P=0&h=220' WHERE product_id = 12;
UPDATE Product SET image_url = 'https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-pro-12-select-wifi-spacegray-202104?wid=400&hei=400&fmt=jpeg&qlt=95&.v=1617068530000' WHERE product_id = 13;
UPDATE Product SET image_url = 'https://tse3.mm.bing.net/th/id/OIP.mU2B5Yv-5mM7K5D0vA5uhQHaE9?pid=Api&P=0&h=220' WHERE product_id = 14;
UPDATE Product SET image_url = 'https://tse4.mm.bing.net/th/id/OIP.QELyA_ITTrFaVpJ4buYPfgHaEK?pid=Api&P=0&h=220' WHERE product_id = 15;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIP.vYtQsTyEVfPlDSt4zMpbKAHaHa?pid=Api&P=0&h=220' WHERE product_id = 16;
UPDATE Product SET image_url = 'https://tse4.mm.bing.net/th/id/OIP.uo7XDnKCifFTcyeDfQvbMAHaGS?pid=Api&P=0&h=220' WHERE product_id = 17;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIP._AYXuH8UO8VJjKj-upReuQHaE1?pid=Api&P=0&h=220' WHERE product_id = 18;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIP.RCzJuim2Lr5G8oXcllCFcAHaGT?pid=Api&P=0&h=220' WHERE product_id = 19;
UPDATE Product SET image_url = 'https://tse3.mm.bing.net/th/id/OIP.eV_AHmvEym2JI4Oc3Y5L4QHaHa?pid=Api&P=0&h=220' WHERE product_id = 20;
UPDATE Product SET image_url = 'https://tse4.mm.bing.net/th/id/OIP.7sOMAtNiAJxgowZt0sKXMgHaEM?pid=Api&P=0&h=220' WHERE product_id = 21;
UPDATE Product SET image_url = 'https://tse3.mm.bing.net/th/id/OIP.wf817HeoysVCut07OT_bHgHaD4?pid=Api&P=0&h=220' WHERE product_id = 22;
UPDATE Product SET image_url = 'https://tse1.mm.bing.net/th/id/OIP.g5zhBLC_Z2FDd5V8taMSugHaE8?pid=Api&P=0&h=220' WHERE product_id = 23;
UPDATE Product SET image_url = 'https://tse4.mm.bing.net/th/id/OIP.wNmLAaPcjxUePQ6g86rwYwHaEK?pid=Api&P=0&h=220' WHERE product_id = 24;
UPDATE Product SET image_url = 'https://tse2.mm.bing.net/th/id/OIP.EeO1c68GytLnlzkjTRhkGgHaHa?pid=Api&P=0&h=220' WHERE product_id = 25;

-- ===========================================
-- VERIFICATION QUERIES
-- ===========================================

USE DBMS;

-- Display admin users
SELECT admin_id, fname, lname, email, role FROM Admin;

-- Display all tables
SHOW TABLES;

SELECT 'SUCCESS! Database setup complete' as Status;
