-- Sample Data for DBMS Project
-- Run this after creating all tables

USE dbms_project;

-- Insert Sample Products
INSERT INTO Product (product_name, brand, price, stock) VALUES
('iPhone 15 Pro', 'Apple', 129900.00, 50),
('Samsung Galaxy S24 Ultra', 'Samsung', 119999.00, 75),
('MacBook Pro M3', 'Apple', 199900.00, 30),
('Dell XPS 15', 'Dell', 149999.00, 40),
('Sony Bravia 55" 4K TV', 'Sony', 79999.00, 25),
('LG OLED 65" TV', 'LG', 159999.00, 15),
('Sony WH-1000XM5', 'Sony', 29999.00, 100),
('AirPods Pro 2', 'Apple', 24999.00, 150),
('Canon EOS R6', 'Canon', 249999.00, 10),
('Sony Alpha A7 IV', 'Sony', 219999.00, 12),
('PlayStation 5', 'Sony', 54999.00, 35),
('Xbox Series X', 'Microsoft', 49999.00, 40),
('iPad Pro 12.9"', 'Apple', 109900.00, 45),
('Samsung Galaxy Tab S9', 'Samsung', 74999.00, 60),
('Apple Watch Series 9', 'Apple', 44900.00, 80),
('Samsung Galaxy Watch 6', 'Samsung', 29999.00, 90),
('HP Pavilion Gaming', 'HP', 84999.00, 50),
('Asus ROG Zephyrus', 'Asus', 179999.00, 20),
('Bose QuietComfort 45', 'Bose', 28999.00, 70),
('JBL Flip 6', 'JBL', 12999.00, 120);

-- Insert Sample Admin (password: admin123)
-- You'll need to hash this password using bcrypt
INSERT INTO Admin (fname, lname, email, role, password, phone_no) VALUES
('Admin', 'User', 'admin@electrostore.com', 'admin', '$2a$10$YourHashedPasswordHere', '9876543210');

-- Note: To create a hashed password for admin, run this in Node.js:
-- const bcrypt = require('bcryptjs');
-- const hash = bcrypt.hashSync('admin123', 10);
-- console.log(hash);

-- Insert Sample Customer (password: password123)
INSERT INTO Customer (fname, lname, street, city, state, pincode, phone_no, email, password) VALUES
('John', 'Doe', '123 Main Street', 'Mumbai', 'Maharashtra', '400001', '9876543210', 'john@example.com', '$2a$10$YourHashedPasswordHere'),
('Jane', 'Smith', '456 Park Avenue', 'Delhi', 'Delhi', '110001', '8765432109', 'jane@example.com', '$2a$10$YourHashedPasswordHere');

-- Verify data
SELECT 'Products Count:' as Info, COUNT(*) as Count FROM Product
UNION ALL
SELECT 'Admins Count:', COUNT(*) FROM Admin
UNION ALL
SELECT 'Customers Count:', COUNT(*) FROM Customer;

SELECT '✅ Sample data inserted successfully!' as Status;
