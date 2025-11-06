-- Check if any customer accounts exist
USE DBMS;

SELECT customer_id, fname, lname, email 
FROM Customer;

-- If empty, you need to sign up first!
