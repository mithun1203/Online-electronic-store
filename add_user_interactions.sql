-- ===========================================
-- ADD USER INTERACTIONS TRACKING
-- ===========================================
-- This will enable real-time recommendations based on browsing behavior

USE DBMS;

-- Create User_Interactions table to track all user activities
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
    INDEX idx_interaction_date (interaction_date)
);

-- Add index for faster queries
CREATE INDEX idx_customer_product ON User_Interactions(customer_id, product_id);

-- Trigger to automatically log purchase interactions when order is placed
DELIMITER $$

CREATE TRIGGER trg_log_purchase_interaction
AFTER INSERT ON Order_Includes
FOR EACH ROW
BEGIN
    DECLARE v_customer_id INT;
    
    -- Get customer_id from the order
    SELECT customer_id INTO v_customer_id
    FROM Orders
    WHERE order_id = NEW.order_id;
    
    -- Log the purchase interaction
    INSERT INTO User_Interactions (customer_id, product_id, interaction_type)
    VALUES (v_customer_id, NEW.product_id, 'purchase');
END $$

DELIMITER ;

-- Optional: Clean up old interactions (older than 90 days) to keep table size manageable
-- You can run this periodically or create an event scheduler
-- DELETE FROM User_Interactions WHERE interaction_date < DATE_SUB(NOW(), INTERVAL 90 DAY);

SELECT '✅ User Interactions table created successfully!' as Status;
