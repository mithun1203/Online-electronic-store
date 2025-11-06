# Electronics Devices Shopping Management System

A complete full-stack e-commerce web application for selling electronic devices, built with React, Node.js, Express, and MySQL.

![Electronics Store](https://img.shields.io/badge/Status-Complete-success)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MySQL](https://img.shields.io/badge/Database-MySQL-orange)

---

## 📋 Table of Contents

1. [Features](#-features)
2. [Tech Stack](#-tech-stack)
3. [Prerequisites](#-prerequisites)
4. [Installation & Setup](#-installation--setup)
5. [Database Setup](#-database-setup)
6. [Running the Application](#-running-the-application)
7. [Project Structure](#-project-structure)
8. [API Documentation](#-api-documentation)
9. [Database Features](#-database-features)
10. [Default Credentials](#-default-credentials)
11. [Screenshots](#-screenshots)
12. [Troubleshooting](#-troubleshooting)

---

## ✨ Features

### Customer Features
- ✅ **User Authentication**: Secure signup/login with JWT and bcrypt password hashing
- ✅ **Product Catalog**: Browse 25+ electronic products with images and descriptions
- ✅ **Category Filters**: Filter by Smartphones, Laptops, Audio, Cameras, Gaming, etc.
- ✅ **Search**: Search products by name or brand
- ✅ **Shopping Cart**: Add, update, remove items with automatic subtotal calculation
- ✅ **Checkout**: Place orders with shipping address capture
- ✅ **Order History**: View past orders with payment and shipment tracking
- ✅ **Profile Management**: Update personal information and addresses
- ✅ **Stock Visibility**: See product availability ("Out of Stock" indicator)

### Admin Features
- ✅ **Admin Dashboard**: Overview statistics (revenue, orders, products, customers)
- ✅ **Product Management**: Full CRUD operations on products
- ✅ **Order Management**: View all orders, update order status
- ✅ **Customer Management**: View all registered customers
- ✅ **Inventory Alerts**: Low stock product notifications
- ✅ **Shipment Tracking**: Automatic tracking number generation

### Database Features
- ✅ **Triggers**: Auto stock reduction, shipment status updates, customer deletion protection
- ✅ **Stored Procedures**: `place_order`, `update_order_status`
- ✅ **Functions**: `get_total_orders`, `calculate_discount`
- ✅ **Relationships**: Proper foreign keys and junction tables

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI library
- **React Router DOM 6.20.0** - Client-side routing
- **Tailwind CSS 3.3.6** - Utility-first CSS framework
- **Axios 1.6.2** - HTTP client
- **Context API** - State management

### Backend
- **Node.js** with **Express 5.1.0** - REST API server
- **MySQL 2** (mysql2 3.15.1) - Database driver with connection pooling
- **JWT (jsonwebtoken 9.0.2)** - Authentication
- **bcryptjs 3.0.2** - Password hashing
- **CORS 2.8.5** - Cross-origin resource sharing
- **dotenv 17.2.3** - Environment variables

### Database
- **MySQL 8.0+** - Relational database with triggers, procedures, and functions

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
2. **MySQL Server** (v8.0 or higher) - [Download](https://dev.mysql.com/downloads/)
3. **MySQL Workbench** (optional but recommended) - [Download](https://dev.mysql.com/downloads/workbench/)
4. **Git** - [Download](https://git-scm.com/)

Verify installations:
```bash
node --version    # Should show v16.x.x or higher
npm --version     # Should show 8.x.x or higher
mysql --version   # Should show MySQL 8.0 or higher
```

---

## 🚀 Installation & Setup

### Step 1: Clone or Extract the Project

If you have the project as a folder:
```bash
cd "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2"
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This will install:
- React and React DOM
- Express and server dependencies
- MySQL driver
- Authentication libraries (JWT, bcrypt)
- Tailwind CSS and PostCSS
- Vite (build tool)

---

## 🗄️ Database Setup

### Step 1: Create Database

Open **MySQL Workbench** or MySQL command line and run:

```sql
CREATE DATABASE DBMS;
USE DBMS;
```

### Step 2: Run Schema

Execute the `schema.sql` file to create all tables:

```sql
source schema.sql;
-- OR copy-paste the contents of schema.sql and execute
```

This creates the following tables:
- `Customer` - Customer accounts
- `Customer_Phone` - Customer phone numbers (multi-valued attribute)
- `Admin` - Administrator accounts
- `Product` - Product catalog
- `Cart` - Shopping carts
- `Cart_Contains` - Cart items (junction table)
- `Orders` - Order records
- `Order_Includes` - Order items (junction table)
- `Payment` - Payment records
- `Shipment` - Shipment tracking

### Step 3: Insert Sample Data

Run the sample data scripts in this order:

```sql
-- Insert products (25 electronic items)
source insert_products.sql;

-- Add category column to products
source add_category_column.sql;

-- Add product images
source add_product_images.sql;

-- Add product descriptions (if separate file exists)
-- source add_descriptions.sql;

-- Insert sample admin
source sample_data.sql;
```

### Step 4: Create Database Triggers

```sql
-- Trigger 1: Reduce stock when order is placed
DELIMITER $$
CREATE TRIGGER trg_reduce_stock
AFTER INSERT ON Order_Includes
FOR EACH ROW
BEGIN 
    UPDATE Product
    SET stock = stock - NEW.quantity
    WHERE product_id = NEW.product_id;
END $$
DELIMITER ;

-- Trigger 2: Update shipment status when order status changes
DELIMITER $$
CREATE TRIGGER trg_update_shipment_status
AFTER UPDATE ON Orders
FOR EACH ROW
BEGIN
    UPDATE Shipment
    SET status = NEW.status
    WHERE order_id = NEW.order_id;
END $$
DELIMITER ;

-- Trigger 3: Prevent deleting customers with orders
DELIMITER $$
CREATE TRIGGER trg_prevent_delete_customer
BEFORE DELETE ON Customer
FOR EACH ROW
BEGIN
    IF EXISTS (SELECT 1 FROM Orders WHERE customer_id = OLD.customer_id) THEN 
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Cannot delete customer with existing orders';
    END IF;
END $$
DELIMITER ;
```

### Step 5: Create Stored Procedures

```sql
-- Procedure 1: Place order
DELIMITER $$
CREATE PROCEDURE place_order(
    IN p_customer_id INT,
    IN p_admin_id INT,
    IN p_total_amount DECIMAL(10,2),
    IN p_status VARCHAR(20),
    IN p_street VARCHAR(100),
    IN p_city VARCHAR(50),
    IN p_state VARCHAR(50),
    IN p_pincode VARCHAR(10)
)
BEGIN
    INSERT INTO Orders(order_date, street, city, state, pincode, total_amount, discount, status, customer_id, admin_id)
    VALUES (CURDATE(), p_street, p_city, p_state, p_pincode, p_total_amount, 0, p_status, p_customer_id, p_admin_id);
END $$
DELIMITER ;

-- Procedure 2: Update order status
DELIMITER $$
CREATE PROCEDURE update_order_status(
    IN p_order_id INT,
    IN p_new_status VARCHAR(20)
)
BEGIN 
    UPDATE Orders
    SET status = p_new_status
    WHERE order_id = p_order_id;
END $$
DELIMITER ;
```

### Step 6: Create Functions

```sql
-- Function 1: Get total orders for a customer
DELIMITER $$
CREATE FUNCTION get_total_orders(p_customer_id INT)
RETURNS INT
DETERMINISTIC
BEGIN 
    DECLARE total_orders INT;
    SELECT COUNT(*) INTO total_orders
    FROM Orders
    WHERE customer_id = p_customer_id;
    RETURN total_orders;
END $$
DELIMITER ;

-- Function 2: Calculate discount
DELIMITER $$
CREATE FUNCTION calculate_discount(
    p_price DECIMAL(10, 2), 
    p_discount DECIMAL(10, 2)
)
RETURNS DECIMAL(10,2)
DETERMINISTIC
BEGIN
    RETURN p_price - (p_price * p_discount / 100);
END $$
DELIMITER ;
```

### Step 7: Insert Admin Account

```sql
-- Admin with hashed password (password: "admin")
INSERT INTO Admin (fname, lname, email, role, password, phone_no)
VALUES ('Site', 'Admin', 'admin@gmail.com', 'admin', 
        '$2b$10$0a9QEYrpHV.9kPCR0sjRo.RsEIFHzVa7Gsb7JmQIV7Vaff6OfCRCm', 
        '9999999999');
```

### Step 8: Verify Database Setup

Check that everything is created correctly:

```sql
-- Check tables
SHOW TABLES;

-- Check products
SELECT COUNT(*) FROM Product;  -- Should show 25

-- Check admin
SELECT * FROM Admin;  -- Should show 1 admin

-- Check triggers
SHOW TRIGGERS;  -- Should show 3 triggers

-- Check procedures
SHOW PROCEDURE STATUS WHERE Db = 'DBMS';  -- Should show 2 procedures

-- Check functions
SHOW FUNCTION STATUS WHERE Db = 'DBMS';  -- Should show 2 functions
```

---

## 🔐 Environment Configuration

### Step 1: Create `.env` File

Create a `.env` file in the **root directory** of the project:

```bash
# Windows PowerShell
New-Item .env

# Or create manually in VS Code
```

### Step 2: Add Environment Variables

Add the following to your `.env` file:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=DBMS

# Server Configuration
PORT=5000

# JWT Secret (change this to a random string in production)
JWT_SECRET=your-secret-key-change-in-production-use-long-random-string-here

# Node Environment
NODE_ENV=development
```

**Important:** Replace `YOUR_MYSQL_PASSWORD_HERE` with your actual MySQL root password.

### Step 3: Example `.env` File

Here's a complete example:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=Narayan1807@
DB_NAME=DBMS
PORT=5000
JWT_SECRET=electronics-store-secret-key-2025-dbms-project
NODE_ENV=development
```

---

## ▶️ Running the Application

### Option 1: Run Backend and Frontend Separately

#### Terminal 1 - Start Backend Server

```bash
node server.js
```

Expected output:
```
✅ MySQL Connected Successfully!
🚀 Server is running!

📡 Backend API: http://localhost:5000
🔗 Frontend: http://localhost:3000

✅ Ready to accept requests!
```

#### Terminal 2 - Start Frontend Development Server

```bash
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

### Option 2: Run Concurrently (Recommended)

You can add this to `package.json` scripts:

```json
"scripts": {
  "dev": "vite",
  "server": "node server.js",
  "start": "concurrently \"npm run server\" \"npm run dev\"",
  "build": "vite build",
  "preview": "vite preview"
}
```

Then install concurrently:
```bash
npm install --save-dev concurrently
```

Run both servers:
```bash
npm start
```

---

## 🌐 Access the Application

Once both servers are running:

- **Frontend (React App)**: http://localhost:3000
- **Backend (API Server)**: http://localhost:5000
- **API Endpoints**: http://localhost:5000/api/...

### Test the API

```bash
# Test if backend is running
curl http://localhost:5000/api/products

# Or open in browser
http://localhost:5000/api/products
```

---

## 📁 Project Structure

```
dbms-mini-project-2/
│
├── src/                          # React Frontend Source
│   ├── components/               # Reusable React Components
│   │   ├── Button.jsx           # Custom button component
│   │   ├── Footer.jsx           # Footer component
│   │   ├── Input.jsx            # Form input component
│   │   ├── Loading.jsx          # Loading spinner
│   │   ├── Navbar.jsx           # Navigation bar
│   │   ├── ProductCard.jsx      # Product display card
│   │   └── ProtectedRoute.jsx   # Route protection HOC
│   │
│   ├── context/                  # React Context API
│   │   ├── AuthContext.jsx      # Authentication state
│   │   └── CartContext.jsx      # Cart state management
│   │
│   ├── pages/                    # Page Components
│   │   ├── Home.jsx             # Landing page
│   │   ├── Login.jsx            # Login page
│   │   ├── Signup.jsx           # Registration page
│   │   ├── Products.jsx         # Product listing with filters
│   │   ├── ProductDetails.jsx   # Single product details
│   │   ├── Cart.jsx             # Shopping cart
│   │   ├── Checkout.jsx         # Checkout page
│   │   ├── Orders.jsx           # Order history
│   │   ├── Profile.jsx          # User profile
│   │   ├── Categories.jsx       # Category browsing
│   │   └── admin/               # Admin Pages
│   │       ├── AdminDashboard.jsx   # Admin home
│   │       ├── AdminProducts.jsx    # Product management
│   │       └── AdminOrders.jsx      # Order management
│   │
│   ├── services/                 # API Service Layer
│   │   └── api.js               # Axios configuration & API calls
│   │
│   ├── App.jsx                   # Main App component with routing
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles with Tailwind
│
├── server.js                     # Express Backend Server
│
├── Database Files/               # SQL Scripts
│   ├── schema.sql               # Database schema
│   ├── insert_products.sql      # Product data
│   ├── add_category_column.sql  # Add categories
│   ├── add_product_images.sql   # Add images
│   └── sample_data.sql          # Sample records
│
├── Documentation/
│   ├── README.md                # This file
│   ├── API_DOCUMENTATION.md     # Complete API reference
│   ├── SETUP_GUIDE.md           # Detailed setup instructions
│   ├── PROJECT_SUMMARY.md       # Project overview
│   └── INTEGRATION_GUIDE.md     # Integration tips
│
├── Configuration Files/
│   ├── package.json             # Dependencies & scripts
│   ├── vite.config.js           # Vite configuration
│   ├── tailwind.config.js       # Tailwind CSS config
│   ├── postcss.config.js        # PostCSS config
│   ├── .env                     # Environment variables (create this)
│   └── .env.example             # Environment template
│
└── index.html                    # HTML entry point
```

---

## 📖 API Documentation

Complete API documentation is available in **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)**.

### Quick API Overview

#### Authentication
- `POST /api/auth/signup` - Register new customer
- `POST /api/auth/login` - Login (customer/admin)
- `GET /api/auth/me` - Get current user

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/filter` - Filter by category, brand, price
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

#### Cart
- `GET /api/cart/:customerId` - Get cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update` - Update quantity
- `DELETE /api/cart/remove` - Remove item
- `DELETE /api/cart/:cartId/clear` - Clear cart

#### Orders
- `POST /api/orders` - Place order
- `GET /api/orders/customer/:customerId` - Get customer orders
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:orderId/status` - Update status (Admin)

#### Payments
- `POST /api/payments` - Create payment
- `GET /api/payments/order/:orderId` - Get payment

#### Shipments
- `POST /api/shipments` - Create shipment (Admin)
- `GET /api/shipments/order/:orderId` - Get shipment
- `GET /api/shipments/track/:trackingNo` - Track shipment

#### Admin
- `GET /api/admin/dashboard` - Dashboard stats
- `GET /api/admin/customers` - All customers
- `GET /api/admin/low-stock` - Low stock alert

---

## 🗂️ Database Features

### Triggers

| Trigger | Table | Event | Action |
|---------|-------|-------|--------|
| `trg_reduce_stock` | `Order_Includes` | After Insert | Reduces product stock |
| `trg_update_shipment_status` | `Orders` | After Update | Updates shipment status |
| `trg_prevent_delete_customer` | `Customer` | Before Delete | Prevents deletion if orders exist |

### Stored Procedures

| Procedure | Parameters | Purpose |
|-----------|------------|---------|
| `place_order` | customer_id, admin_id, amount, status, address | Creates new order |
| `update_order_status` | order_id, new_status | Updates order status |

### Functions

| Function | Parameters | Returns | Purpose |
|----------|------------|---------|---------|
| `get_total_orders` | customer_id | INT | Count of customer orders |
| `calculate_discount` | price, discount% | DECIMAL | Calculate discounted price |

---

## 🔑 Default Credentials

### Admin Account
- **Email**: `admin@gmail.com`
- **Password**: `admin`
- **Role**: Administrator

### Test Customer (Create your own)
Use the signup page to create a new customer account.

---

## 🎨 Screenshots

### Customer Interface
- Home Page: Product catalog with categories
- Product Details: Full product information with "Add to Cart"
- Shopping Cart: Review items, update quantities
- Checkout: Enter shipping details
- Order History: Track orders with shipment info

### Admin Interface
- Dashboard: Stats and quick actions
- Product Management: CRUD operations
- Order Management: Update order status
- Customer List: View all customers
- Low Stock Alerts: Inventory warnings

---

## 🐛 Troubleshooting

### Database Connection Error

**Error**: `❌ Database connection failed`

**Solutions**:
1. Check if MySQL server is running
2. Verify credentials in `.env` file
3. Ensure database `DBMS` exists
4. Check if port 3306 is available

```bash
# Windows - Check MySQL service
Get-Service MySQL*

# Start MySQL if not running
Start-Service MySQL80
```

### Port Already in Use

**Error**: `Port 5000 is already in use`

**Solutions**:
```bash
# Windows PowerShell - Find process on port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
Stop-Process -Id PID -Force

# Or change PORT in .env to 5001
```

### Frontend Can't Connect to Backend

**Error**: Network error or CORS error

**Solutions**:
1. Ensure backend is running on port 5000
2. Check if frontend proxy is configured
3. Verify CORS settings in `server.js`
4. Clear browser cache

### Product Images Not Loading

**Solutions**:
1. Check if `image_url` column exists in Product table
2. Verify image URLs are accessible
3. Check browser console for errors
4. Ensure images are HTTPS URLs

### Password Login Fails

**Error**: Invalid email or password

**Solutions**:
1. Verify password is hashed in database
2. Check bcrypt comparison in `server.js`
3. Ensure you're using correct credentials
4. Try creating a new account

### npm install Errors

**Solutions**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### MySQL Trigger/Procedure Not Working

**Solutions**:
```sql
-- Check if triggers exist
SHOW TRIGGERS;

-- Check if procedures exist
SHOW PROCEDURE STATUS WHERE Db = 'DBMS';

-- Drop and recreate if needed
DROP TRIGGER IF EXISTS trg_reduce_stock;
-- Then recreate the trigger
```

---

## 📝 Additional Notes

### Password Hashing
All passwords are hashed using bcrypt with 10 salt rounds before storing in the database.

### JWT Token Expiration
Tokens expire after 24 hours. Users will need to login again after expiration.

### Cart Persistence
Shopping cart data persists in the database, so users can resume shopping across sessions.

### Stock Management
Product stock is automatically reduced when orders are placed via the `trg_reduce_stock` trigger.

### Order Status Flow
```
Pending → Shipped → Delivered
        ↓
    Cancelled
```

When order status changes, shipment status automatically updates via `trg_update_shipment_status` trigger.

---

## 🤝 Contributing

This is an academic project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📄 License

This project is created for educational purposes as part of DBMS course.

---

## 📞 Support

For issues or questions:
1. Check the [Troubleshooting](#-troubleshooting) section
2. Review [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
3. Check database trigger/procedure syntax
4. Verify environment configuration

---

## 🎯 Project Requirements Met

✅ **Authentication**: JWT + bcrypt password hashing  
✅ **Role-Based Access**: Customer and Admin roles  
✅ **Product Management**: Full CRUD by admin  
✅ **Shopping Cart**: Add/update/remove with persistence  
✅ **Order Placement**: Using stored procedure  
✅ **Stock Reduction**: Automatic via trigger  
✅ **Payment Processing**: Mock payment system  
✅ **Shipment Tracking**: Auto-generated tracking numbers  
✅ **Triggers**: 3 triggers implemented  
✅ **Stored Procedures**: 2 procedures implemented  
✅ **Functions**: 2 functions implemented  
✅ **API Documentation**: Complete with examples  
✅ **Setup Guide**: Step-by-step instructions  

---

**Built with ❤️ for DBMS Mini Project**

**Last Updated**: October 14, 2025
