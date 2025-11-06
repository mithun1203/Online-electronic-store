USE DBMS;

SET FOREIGN_KEY_CHECKS = 0;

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

DROP TRIGGER IF EXISTS trg_reduce_stock;
DROP TRIGGER IF EXISTS trg_update_shipment_status;
DROP TRIGGER IF EXISTS trg_prevent_delete_customer;
DROP TRIGGER IF EXISTS trg_log_purchase_interaction;

DROP PROCEDURE IF EXISTS place_order;
DROP PROCEDURE IF EXISTS update_order_status;

DROP FUNCTION IF EXISTS get_total_orders;
DROP FUNCTION IF EXISTS calculate_discount;

SET FOREIGN_KEY_CHECKS = 1;

SELECT '✅ Database cleaned!' as Status;