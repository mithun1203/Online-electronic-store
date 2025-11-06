# 📁 Project Files Overview

Quick reference to all project files and their purposes.

---

## 📂 File Structure

```
dbms-mini-project-2/
│
├── 📄 Core Application Files
│   ├── server.js                     ⭐ Backend Express server
│   ├── index.html                    📄 HTML entry point
│   ├── package.json                  📦 Dependencies & scripts
│   └── .env                          🔐 Environment config (create this!)
│
├── 🗄️ Database Files
│   ├── schema.sql                    📊 Database tables
│   ├── insert_products.sql           📦 25 product records
│   ├── add_category_column.sql       🏷️ Category setup
│   ├── add_product_images.sql        🖼️ Product images
│   └── sample_data.sql               📋 Sample data
│
├── 📚 Documentation Files
│   ├── README_COMPLETE.md            📖 Main documentation (THIS IS KEY!)
│   ├── API_DOCUMENTATION.md          🔗 Complete API reference
│   ├── QUICKSTART.md                 ⚡ 5-minute setup guide
│   ├── TESTING_GUIDE.md              🧪 Testing instructions
│   ├── PROJECT_COMPLETION_SUMMARY.md 🎯 What was built
│   ├── PROJECT_FILES_OVERVIEW.md     📁 This file
│   ├── API_REFERENCE.md              📄 Original API docs
│   ├── BACKEND_SETUP.md              🔧 Backend info
│   ├── SETUP_GUIDE.md                📝 Setup instructions
│   ├── INTEGRATION_GUIDE.md          🔗 Integration tips
│   └── PROJECT_SUMMARY.md            📊 Project overview
│
├── ⚙️ Configuration Files
│   ├── vite.config.js                ⚙️ Vite configuration
│   ├── tailwind.config.js            🎨 Tailwind CSS config
│   ├── postcss.config.js             📝 PostCSS config
│   └── .env.example                  📋 Environment template
│
├── 🎨 Frontend Source (src/)
│   ├── main.jsx                      🚀 React entry point
│   ├── App.jsx                       📱 Main app component
│   ├── index.css                     🎨 Global styles
│   │
│   ├── components/                   🧩 Reusable components
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── Input.jsx
│   │   ├── Loading.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/                      🔄 State management
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   │
│   ├── pages/                        📄 Page components
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Products.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Orders.jsx
│   │   ├── Profile.jsx
│   │   ├── Categories.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminProducts.jsx
│   │       └── AdminOrders.jsx
│   │
│   └── services/
│       └── api.js                    🔗 API service layer
│
└── 🛠️ Helper Scripts
    ├── hash-password.js              🔐 Password hashing utility
    └── 1.py                          🐍 Python script (if any)
```

---

## 📖 Documentation Files - What to Read

### 🚀 **START HERE**

1. **README_COMPLETE.md** ⭐⭐⭐
   - **Most important file!**
   - Complete setup instructions
   - Database setup steps
   - Environment configuration
   - Running the application
   - Troubleshooting guide
   - **Read this first!**

2. **QUICKSTART.md** ⚡
   - 5-minute quick start
   - Condensed setup steps
   - Perfect for experienced developers
   - Fast deployment guide

---

### 📚 **Reference Documentation**

3. **API_DOCUMENTATION.md** 🔗
   - Complete API reference
   - All 42 endpoints documented
   - Request/response examples
   - Error codes
   - cURL examples
   - Postman guide
   - **Use this for API integration**

4. **TESTING_GUIDE.md** 🧪
   - How to test everything
   - Database trigger tests
   - Procedure tests
   - Integration tests
   - Security tests
   - **Use this to verify your setup**

5. **PROJECT_COMPLETION_SUMMARY.md** 🎯
   - What was built
   - Features implemented
   - Statistics
   - Architecture diagram
   - Requirements checklist
   - **Use this for project overview**

---

### 📄 **Additional Resources**

6. **PROJECT_FILES_OVERVIEW.md** (this file)
   - File structure explanation
   - What each file does
   - Where to find things

7. **API_REFERENCE.md**
   - Original API documentation
   - Endpoint overview

8. **SETUP_GUIDE.md**
   - Additional setup information
   - Configuration details

9. **BACKEND_SETUP.md**
   - Backend-specific setup
   - Server configuration

10. **INTEGRATION_GUIDE.md**
    - Integration tips
    - How components connect

11. **PROJECT_SUMMARY.md**
    - High-level project overview

---

## 🗄️ Database Files - Execution Order

Execute these SQL files **in this order**:

### Step 1: Create Database
```sql
CREATE DATABASE DBMS;
USE DBMS;
```

### Step 2: Create Tables
```sql
source schema.sql;
```

Creates:
- Customer
- Customer_Phone
- Admin
- Product
- Cart
- Cart_Contains
- Orders
- Order_Includes
- Payment
- Shipment

### Step 3: Insert Products
```sql
source insert_products.sql;
```

Adds 25 electronic products.

### Step 4: Add Categories
```sql
source add_category_column.sql;
```

Adds category column and categorizes products.

### Step 5: Add Images
```sql
source add_product_images.sql;
```

Adds image URLs to products.

### Step 6: Add Sample Data
```sql
source sample_data.sql;
```

Adds admin account and any sample records.

### Step 7: Create Triggers
```sql
-- Run trigger creation statements
-- (See README_COMPLETE.md for full code)
```

Creates:
- `trg_reduce_stock`
- `trg_update_shipment_status`
- `trg_prevent_delete_customer`

### Step 8: Create Procedures
```sql
-- Run procedure creation statements
-- (See README_COMPLETE.md for full code)
```

Creates:
- `place_order`
- `update_order_status`

### Step 9: Create Functions
```sql
-- Run function creation statements
-- (See README_COMPLETE.md for full code)
```

Creates:
- `get_total_orders`
- `calculate_discount`

---

## 🎨 Frontend Files Explained

### Entry Points

**index.html**
- HTML shell for React app
- Links to main.jsx

**main.jsx**
- React entry point
- Renders App component
- Sets up routing

**App.jsx**
- Main application component
- Defines all routes
- Wraps with Context providers

**index.css**
- Global styles
- Tailwind CSS imports
- Custom CSS

---

### Components (`src/components/`)

**Button.jsx**
- Reusable button component
- Consistent styling

**Footer.jsx**
- Site footer
- Copyright and links

**Input.jsx**
- Form input component
- Validation support

**Loading.jsx**
- Loading spinner
- Shows during API calls

**Navbar.jsx**
- Site navigation
- User menu
- Cart icon
- Responsive mobile menu

**ProductCard.jsx**
- Product display card
- Used in product grid
- Shows image, name, price
- Add to cart button

**ProtectedRoute.jsx**
- Route protection HOC
- Redirects if not authenticated
- Role-based access control

---

### Context (`src/context/`)

**AuthContext.jsx**
- User authentication state
- Login/logout functions
- User data storage
- JWT token management

**CartContext.jsx**
- Shopping cart state
- Add/remove/update functions
- Cart persistence
- Subtotal calculation

---

### Pages (`src/pages/`)

**Home.jsx**
- Landing page
- Featured products
- Welcome message

**Login.jsx**
- Login form
- Handles customer and admin login
- JWT token storage

**Signup.jsx**
- Customer registration
- Form validation
- Password hashing

**Products.jsx**
- Product catalog
- Category filters
- Search functionality
- Product grid

**ProductDetails.jsx**
- Single product view
- Full details
- Stock status
- Add to cart

**Cart.jsx**
- Shopping cart page
- Update quantities
- Remove items
- View subtotal
- Checkout button

**Checkout.jsx**
- Order placement
- Shipping address form
- Payment method selection
- Order confirmation

**Orders.jsx**
- Order history
- Order details
- Tracking information
- Payment status

**Profile.jsx**
- User profile
- Update information
- View account details

**Categories.jsx**
- Category browsing
- Filter by category

---

### Admin Pages (`src/pages/admin/`)

**AdminDashboard.jsx**
- Admin home page
- Statistics overview
- Quick actions
- Alerts

**AdminProducts.jsx**
- Product management
- CRUD operations
- Inventory view
- Add/edit/delete products

**AdminOrders.jsx**
- Order management
- View all orders
- Update order status
- Customer details

---

### Services (`src/services/`)

**api.js**
- Axios configuration
- API endpoints
- Request interceptors
- Auth token handling
- Error handling

Exports:
- authAPI
- productAPI
- cartAPI
- orderAPI
- paymentAPI
- shipmentAPI
- customerAPI
- adminAPI

---

## ⚙️ Configuration Files

**vite.config.js**
- Vite build configuration
- Dev server settings
- React plugin

**tailwind.config.js**
- Tailwind CSS configuration
- Custom colors
- Screen breakpoints
- Plugins

**postcss.config.js**
- PostCSS configuration
- Tailwind processing
- Autoprefixer

**package.json**
- Project dependencies
- NPM scripts
- Project metadata

**Scripts available:**
```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
node server.js   # Start backend server
```

---

## 🔐 Environment Files

**.env** (YOU MUST CREATE THIS!)
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=DBMS
PORT=5000
JWT_SECRET=your-secret-key
NODE_ENV=development
```

**.env.example**
- Template for .env file
- Shows required variables
- Copy and rename to .env

---

## 🔧 Backend Server (server.js)

**Lines 1-40**: Configuration & Setup
- Imports
- Express app creation
- Middleware setup
- Database connection pool
- JWT configuration

**Lines 41-70**: Authentication Middleware
- `authenticateToken` - Verify JWT
- `isAdmin` - Check admin role

**Lines 71-130**: Auth Routes
- POST `/auth/signup`
- POST `/auth/login`
- GET `/auth/me`
- POST `/auth/logout`

**Lines 131-250**: Product Routes
- GET `/products`
- GET `/products/:id`
- GET `/products/search`
- GET `/products/filter`
- POST `/products` (admin)
- PUT `/products/:id` (admin)
- DELETE `/products/:id` (admin)

**Lines 251-280**: Category & Brand Routes
- GET `/categories`
- GET `/brands`

**Lines 281-400**: Cart Routes
- GET `/cart/:customerId`
- POST `/cart/add`
- PUT `/cart/update`
- DELETE `/cart/remove`
- DELETE `/cart/:cartId/clear`
- Helper: `updateCartSubtotal()`

**Lines 401-520**: Order Routes
- POST `/orders` (uses stored procedure)
- GET `/orders/customer/:customerId`
- GET `/orders` (admin)
- PUT `/orders/:orderId/status` (admin, uses stored procedure)

**Lines 521-560**: Payment Routes
- POST `/payments`
- GET `/payments/order/:orderId`
- PUT `/payments/:paymentId/status`

**Lines 561-620**: Shipment Routes
- POST `/shipments` (admin)
- GET `/shipments/order/:orderId`
- GET `/shipments/track/:trackingNo`
- PUT `/shipments/:shipmentId/status` (admin)

**Lines 621-670**: Customer Routes
- GET `/customers/:customerId`
- PUT `/customers/:customerId`

**Lines 671-730**: Admin Routes
- GET `/admin/dashboard`
- GET `/admin/customers`
- GET `/admin/low-stock`

**Lines 731-750**: Server Start
- Listen on PORT
- Success message

---

## 📊 Key Statistics

| Category | Count |
|----------|-------|
| Database Tables | 10 |
| Database Triggers | 3 |
| Stored Procedures | 2 |
| Functions | 2 |
| API Endpoints | 42 |
| React Pages | 13 |
| React Components | 7 |
| Documentation Files | 11 |
| Sample Products | 25 |
| Product Categories | 11 |

---

## 🎯 What Each File Does - Quick Reference

### Must Create
- ✅ `.env` - **YOU MUST CREATE THIS!**

### Must Run (Database)
1. ✅ `schema.sql` - Creates tables
2. ✅ `insert_products.sql` - Adds products
3. ✅ `add_category_column.sql` - Adds categories
4. ✅ `add_product_images.sql` - Adds images
5. ✅ Trigger SQL - Creates triggers
6. ✅ Procedure SQL - Creates procedures
7. ✅ Function SQL - Creates functions

### Must Run (Application)
1. ✅ `node server.js` - Start backend
2. ✅ `npm run dev` - Start frontend

### Must Read
1. ✅ `README_COMPLETE.md` - Full setup guide
2. ✅ `API_DOCUMENTATION.md` - API reference
3. ✅ `QUICKSTART.md` - Quick start

---

## 🚀 Quick Start Summary

```bash
# 1. Setup database (MySQL)
CREATE DATABASE DBMS;
# Run all SQL files

# 2. Create .env file
# Add your MySQL password

# 3. Install dependencies
npm install

# 4. Start servers
node server.js          # Terminal 1
npm run dev             # Terminal 2

# 5. Access app
# http://localhost:3000
```

---

## 📞 Where to Find Help

| Issue | File to Check |
|-------|---------------|
| Setup problems | `README_COMPLETE.md` |
| API not working | `API_DOCUMENTATION.md` |
| Database errors | `TESTING_GUIDE.md` |
| Quick start | `QUICKSTART.md` |
| What was built | `PROJECT_COMPLETION_SUMMARY.md` |
| File structure | `PROJECT_FILES_OVERVIEW.md` (this file) |
| Testing | `TESTING_GUIDE.md` |

---

## 🎉 Ready to Start!

You now have a complete understanding of all project files. 

**Next steps:**
1. Read `README_COMPLETE.md`
2. Follow `QUICKSTART.md`
3. Run tests from `TESTING_GUIDE.md`
4. Reference `API_DOCUMENTATION.md` as needed

**Happy coding! 🚀**

---

**Last Updated**: October 14, 2025
