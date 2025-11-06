-- ===========================================
-- QUICK DROP ALL TABLES (Run this first if you get foreign key errors)
-- ===========================================

USE DBMS;

-- Disable foreign key checks temporarily
SET FOREIGN_KEY_CHECKS = 0;

-- Drop all tables
DROP TABLE IF EXISTS User_Interactions;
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

-- Drop triggers
DROP TRIGGER IF EXISTS trg_reduce_stock;
DROP TRIGGER IF EXISTS trg_update_shipment_status;
DROP TRIGGER IF EXISTS trg_prevent_delete_customer;
DROP TRIGGER IF EXISTS trg_log_purchase_interaction;

-- Drop procedures
DROP PROCEDURE IF EXISTS place_order;
DROP PROCEDURE IF EXISTS update_order_status;

-- Drop functions
DROP FUNCTION IF EXISTS get_total_orders;
DROP FUNCTION IF EXISTS calculate_discount;

-- Re-enable foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

SELECT '✅ All tables dropped! Now run mainDatabase.sql' as Status;
