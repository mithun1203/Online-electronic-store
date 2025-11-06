-- ========================================
-- DIAGNOSTIC QUERIES TO CHECK DATABASE STATE
-- ========================================
-- Run these queries in MySQL Workbench to verify everything exists

USE DBMS;

-- 1. Check all tables exist
SHOW TABLES;

-- 2. Count products in database
SELECT COUNT(*) AS Total_Products FROM Product;

-- 3. Show first 5 products to verify data
SELECT product_id, product_name, brand, category, price, stock 
FROM Product 
LIMIT 5;

-- 4. Check admin account exists
SELECT admin_id, email, fname, lname, role 
FROM Admin;

-- 5. Check if any customers exist
SELECT COUNT(*) AS Total_Customers FROM Customer;

-- 6. Check if any orders exist
SELECT COUNT(*) AS Total_Orders FROM Orders;

-- 7. Check triggers exist
SHOW TRIGGERS;

-- 8. Check procedures exist
SHOW PROCEDURE STATUS WHERE Db = 'DBMS';

-- 9. Check functions exist
SHOW FUNCTION STATUS WHERE Db = 'DBMS';

-- ========================================
-- If any of the above queries fail or return 0, 
-- you need to run COMPLETE_DATABASE_SETUP.sql again
-- ========================================
