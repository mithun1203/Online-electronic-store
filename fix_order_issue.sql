-- ===========================================
-- QUICK FIX FOR ORDER PLACEMENT ISSUES
-- ===========================================
-- If you can't run the full mainDatabase.sql, run this quick fix
-- This will allow orders to work while setting up recommendations tracking

USE DBMS;

-- First, drop the problematic trigger if it exists
DROP TRIGGER IF EXISTS trg_log_purchase_interaction;

-- Create User_Interactions table if it doesn't exist
CREATE TABLE IF NOT EXISTS User_Interactions (
    interaction_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    product_id INT NOT NULL,
    interaction_type ENUM('view', 'cart_add', 'search', 'purchase') NOT NULL,
    interaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    session_id VARCHAR(100),
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE SET NULL,
    FOREIGN KEY (product_id) REFERENCES Product(product_id) ON DELETE CASCADE,
    INDEX idx_customer_date (customer_id, interaction_date),
    INDEX idx_product_type (product_id, interaction_type),
    INDEX idx_interaction_date (interaction_date),
    INDEX idx_customer_product (customer_id, product_id)
);

-- Recreate the trigger with error handling so orders won't fail
DELIMITER $$
CREATE TRIGGER trg_log_purchase_interaction
AFTER INSERT ON Order_Includes
FOR EACH ROW
BEGIN
    DECLARE v_customer_id INT;
    DECLARE CONTINUE HANDLER FOR SQLEXCEPTION BEGIN END;
    
    SELECT customer_id INTO v_customer_id FROM Orders WHERE order_id = NEW.order_id;
    INSERT INTO User_Interactions (customer_id, product_id, interaction_type)
    VALUES (v_customer_id, NEW.product_id, 'purchase');
END $$
DELIMITER ;

SELECT '✅ Fix applied! You can now place orders and recommendations will be tracked.' as Status;
DESCRIBE User_Interactions;
