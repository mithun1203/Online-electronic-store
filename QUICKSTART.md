# 🚀 Quick Start Guide

Get the Electronics Store up and running in 5 minutes!

---

## ⚡ Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js (v16+)
- ✅ MySQL Server (v8.0+)
- ✅ MySQL password ready

---

## 📋 Step 1: Database Setup (2 minutes)

### Open MySQL Workbench or Command Line

```sql
-- 1. Create database
CREATE DATABASE DBMS;
USE DBMS;

-- 2. Create tables (run schema.sql or paste all table creation statements)

-- 3. Insert products
-- Run insert_products.sql

-- 4. Add categories and images
-- Run add_category_column.sql
-- Run add_product_images.sql

-- 5. Create triggers
DELIMITER $$
CREATE TRIGGER trg_reduce_stock
AFTER INSERT ON Order_Includes
FOR EACH ROW
BEGIN 
    UPDATE Product SET stock = stock - NEW.quantity WHERE product_id = NEW.product_id;
END $$

CREATE TRIGGER trg_update_shipment_status
AFTER UPDATE ON Orders
FOR EACH ROW
BEGIN
    UPDATE Shipment SET status = NEW.status WHERE order_id = NEW.order_id;
END $$

CREATE TRIGGER trg_prevent_delete_customer
BEFORE DELETE ON Customer
FOR EACH ROW
BEGIN
    IF EXISTS (SELECT 1 FROM Orders WHERE customer_id = OLD.customer_id) THEN 
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Cannot delete customer with existing orders';
    END IF;
END $$
DELIMITER ;

-- 6. Create procedures
DELIMITER $$
CREATE PROCEDURE place_order(
    IN p_customer_id INT, IN p_admin_id INT, IN p_total_amount DECIMAL(10,2),
    IN p_status VARCHAR(20), IN p_street VARCHAR(100), IN p_city VARCHAR(50),
    IN p_state VARCHAR(50), IN p_pincode VARCHAR(10)
)
BEGIN
    INSERT INTO Orders(order_date, street, city, state, pincode, total_amount, discount, status, customer_id, admin_id)
    VALUES (CURDATE(), p_street, p_city, p_state, p_pincode, p_total_amount, 0, p_status, p_customer_id, p_admin_id);
END $$

CREATE PROCEDURE update_order_status(IN p_order_id INT, IN p_new_status VARCHAR(20))
BEGIN 
    UPDATE Orders SET status = p_new_status WHERE order_id = p_order_id;
END $$
DELIMITER ;

-- 7. Create functions
DELIMITER $$
CREATE FUNCTION get_total_orders(p_customer_id INT)
RETURNS INT DETERMINISTIC
BEGIN 
    DECLARE total_orders INT;
    SELECT COUNT(*) INTO total_orders FROM Orders WHERE customer_id = p_customer_id;
    RETURN total_orders;
END $$

CREATE FUNCTION calculate_discount(p_price DECIMAL(10,2), p_discount DECIMAL(10,2))
RETURNS DECIMAL(10,2) DETERMINISTIC
BEGIN
    RETURN p_price - (p_price * p_discount / 100);
END $$
DELIMITER ;

-- 8. Insert admin account (password: "admin")
INSERT INTO Admin (fname, lname, email, role, password, phone_no)
VALUES ('Site', 'Admin', 'admin@gmail.com', 'admin', 
        '$2b$10$0a9QEYrpHV.9kPCR0sjRo.RsEIFHzVa7Gsb7JmQIV7Vaff6OfCRCm', 
        '9999999999');

-- 9. Verify setup
SELECT COUNT(*) FROM Product;  -- Should be 25
SELECT * FROM Admin;           -- Should show 1 admin
SHOW TRIGGERS;                 -- Should show 3 triggers
```

---

## 🔧 Step 2: Environment Configuration (1 minute)

### Create `.env` file in project root:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD
DB_NAME=DBMS
PORT=5000
JWT_SECRET=electronics-store-secret-2025
NODE_ENV=development
```

**Replace `YOUR_MYSQL_PASSWORD` with your actual MySQL password!**

---

## 📦 Step 3: Install Dependencies (1 minute)

Open PowerShell in project folder:

```bash
npm install
```

Wait for all packages to install...

---

## ▶️ Step 4: Start the Application (1 minute)

### Option A: Two Terminals (Recommended)

**Terminal 1 - Backend:**
```bash
node server.js
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Option B: One Terminal (If you have concurrently installed)

```bash
npm start
```

---

## 🌐 Step 5: Access the App

Open your browser:

- **Frontend**: http://localhost:3000
- **API**: http://localhost:5000/api/products

---

## 🔑 Login Credentials

### Admin Access
- **Email**: admin@gmail.com
- **Password**: admin

### Customer Access
Create your own account using the Signup page!

---

## ✅ Verify Everything Works

### Test 1: Check Products
Open: http://localhost:3000

You should see 25 electronic products.

### Test 2: Admin Login
1. Go to http://localhost:3000/login
2. Login with admin@gmail.com / admin
3. You should see admin dashboard

### Test 3: Customer Signup
1. Click "Sign Up"
2. Create a new account
3. Add products to cart
4. Place an order

---

## 🐛 Common Issues

### "Database connection failed"
- ✅ Check if MySQL is running
- ✅ Verify password in `.env` file
- ✅ Ensure database DBMS exists

### "Port 5000 already in use"
- ✅ Kill the process or change PORT in `.env` to 5001

### "Cannot GET /api/products"
- ✅ Make sure backend is running (node server.js)
- ✅ Check console for errors

### Products don't have images
- ✅ Run add_product_images.sql
- ✅ Check image_url column exists

---

## 📚 Next Steps

- Read [README_COMPLETE.md](./README_COMPLETE.md) for full documentation
- Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for API reference
- Explore admin dashboard features
- Test triggers by placing orders

---

## 🎉 You're All Set!

Your Electronics Store is now running!

- Browse products
- Add to cart
- Place orders
- Track shipments
- Manage products (admin)

**Enjoy! 🛒**
