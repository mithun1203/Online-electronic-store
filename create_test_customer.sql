-- Create a test customer account
USE DBMS;

-- Password: test123 (hashed with bcrypt)
INSERT INTO Customer (fname, lname, street, city, state, pincode, phone_no, email, password)
VALUES 
('Test', 'User', '123 Test Street', 'Bangalore', 'Karnataka', '560001', '9876543210', 
 'test@gmail.com', '$2b$10$YourHashedPasswordHere');

-- Note: The password needs to be properly hashed with bcrypt
-- It's better to sign up through the website!
