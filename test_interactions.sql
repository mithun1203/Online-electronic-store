-- ===========================================
-- TEST USER INTERACTIONS TRACKING
-- ===========================================
-- Run these queries in MySQL Workbench to verify everything is working

USE DBMS;

-- 1. Check if User_Interactions table exists
SHOW TABLES LIKE 'User_Interactions';

-- 2. Check table structure
DESCRIBE User_Interactions;

-- 3. Check if any interactions have been tracked
SELECT COUNT(*) as total_interactions FROM User_Interactions;

-- 4. View recent interactions
SELECT 
    ui.*,
    c.fname,
    c.lname,
    p.product_name,
    p.category
FROM User_Interactions ui
LEFT JOIN Customer c ON ui.customer_id = c.customer_id
JOIN Product p ON ui.product_id = p.product_id
ORDER BY ui.interaction_date DESC
LIMIT 20;

-- 5. Check interactions by type
SELECT 
    interaction_type,
    COUNT(*) as count
FROM User_Interactions
GROUP BY interaction_type;

-- 6. Check your recent interactions (replace X with your customer_id)
-- SELECT * FROM User_Interactions WHERE customer_id = X ORDER BY interaction_date DESC LIMIT 10;
