# 🚀 Quick Backend Setup Guide

## ✅ What You Have Now

1. **server.js** - Complete Express.js backend with all API endpoints
2. **.env** - Database configuration file
3. **sample_data.sql** - Sample products and users
4. **hash-password.js** - Tool to generate password hashes

---

## 📋 Setup Steps

### Step 1: Configure Database Connection

Edit `.env` file with your MySQL credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD    # ← Update this!
DB_NAME=dbms_project
```

### Step 2: Hash Admin Password

Run this command to generate password hashes:

```bash
node hash-password.js
```

Copy the hashed password from the output.

### Step 3: Insert Sample Data

1. Open MySQL Workbench or command line
2. Run the SQL file:

```bash
mysql -u root -p dbms_project < sample_data.sql
```

Or manually:
- Open `sample_data.sql`
- Replace `$2a$10$YourHashedPasswordHere` with the hash from Step 2
- Execute in MySQL Workbench

### Step 4: Start Backend Server

```bash
node server.js
```

You should see:
```
✅ MySQL Connected Successfully!
🚀 Server is running!
📡 Backend API: http://localhost:5000
```

### Step 5: Start Frontend

Open a new terminal:

```bash
npm run dev
```

---

## 🧪 Testing

### Test 1: Check Backend is Running

Open browser: http://localhost:5000/api/products

You should see JSON array of products.

### Test 2: Test Login

**Admin Login:**
- Email: `admin@electrostore.com`
- Password: `admin123`

**Customer Login:**
- Email: `john@example.com`  
- Password: `password123`

### Test 3: Full Flow

1. Go to http://localhost:3000
2. Click "Sign Up" and create account
3. Browse products
4. Add items to cart
5. Place order
6. View orders

---

## 🔧 API Endpoints Available

### Authentication
- `POST /api/auth/signup` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - All products
- `GET /api/products/:id` - Product details
- `GET /api/products/search?q=query` - Search
- `POST /api/products` - Create (Admin)
- `PUT /api/products/:id` - Update (Admin)
- `DELETE /api/products/:id` - Delete (Admin)

### Cart
- `GET /api/cart/:customerId` - Get cart
- `POST /api/cart/add` - Add to cart
- `PUT /api/cart/update` - Update quantity
- `DELETE /api/cart/remove` - Remove item

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/customer/:customerId` - User orders
- `GET /api/orders` - All orders (Admin)
- `PUT /api/orders/:orderId/status` - Update status (Admin)

### Admin
- `GET /api/admin/dashboard` - Dashboard stats

---

## 🐛 Troubleshooting

### Can't connect to database?
✅ Check MySQL is running
✅ Verify credentials in `.env`
✅ Ensure database `dbms_project` exists

### Port 5000 already in use?
Change PORT in `.env`:
```env
PORT=5001
```
And update frontend `src/services/api.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

### CORS errors?
Backend already configured for CORS!
Ensure frontend is on http://localhost:3000

### Login not working?
1. Run `node hash-password.js`
2. Update database with hashed passwords
3. Try login again

---

## 📊 Database Schema

Make sure these tables exist:
- ✅ Customer
- ✅ Admin  
- ✅ Product
- ✅ Cart
- ✅ Cart_Contains
- ✅ Orders
- ✅ Order_Includes
- ✅ Payment (optional)
- ✅ Shipment (optional)

---

## 🎯 Quick Test Commands

```bash
# Test products endpoint
curl http://localhost:5000/api/products

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

---

## ✨ You're All Set!

1. Backend: http://localhost:5000 ✅
2. Frontend: http://localhost:3000 ✅
3. Database: MySQL connected ✅

**Start shopping! 🛒**
