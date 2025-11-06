# Backend Integration Checklist

Use this checklist to integrate your backend with the ElectroStore frontend.

## ✅ Setup Checklist

### 1. Backend Server Setup
- [ ] MySQL database is running
- [ ] All tables are created (Customer, Admin, Product, Cart, Orders, etc.)
- [ ] Sample data is inserted for testing
- [ ] Backend server is running on specified port (e.g., 5000)

### 2. CORS Configuration
- [ ] Enable CORS on your backend
- [ ] Allow origin: `http://localhost:3000`
- [ ] Allow methods: `GET, POST, PUT, DELETE, OPTIONS`
- [ ] Allow headers: `Content-Type, Authorization`

**Example (Express.js):**
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### 3. JWT Configuration
- [ ] JWT secret key is set
- [ ] Tokens expire after reasonable time (e.g., 24h)
- [ ] Token includes user/admin ID and role
- [ ] Token verification middleware is implemented

**Token Payload Should Include:**
```json
{
  "customer_id": 1,
  "email": "user@example.com",
  "role": "customer",  // or "admin"
  "iat": 1234567890,
  "exp": 1234654290
}
```

### 4. Frontend Configuration
- [ ] Update `src/services/api.js` with your backend URL
- [ ] Test connection with backend

```javascript
// src/services/api.js line 4
const API_BASE_URL = 'http://localhost:5000/api'; // ← Update this
```

---

## 🔌 API Endpoints Implementation

### Authentication (Priority: HIGH)
- [ ] **POST** `/api/auth/login` - Login
  - Takes: email, password
  - Returns: token, user object
  - Status: 200 (success), 401 (invalid credentials)

- [ ] **POST** `/api/auth/signup` - Signup
  - Takes: fname, lname, email, password, phone_no, address fields
  - Returns: token, user object
  - Status: 201 (created), 400 (validation error), 409 (email exists)

- [ ] **POST** `/api/auth/logout` - Logout (optional)
  - Takes: nothing
  - Returns: success message
  - Status: 200

- [ ] **GET** `/api/auth/me` - Get current user
  - Takes: nothing (uses token)
  - Returns: user object
  - Status: 200, 401 (unauthorized)

### Products (Priority: HIGH)
- [ ] **GET** `/api/products` - Get all products
  - Optional params: limit, offset
  - Returns: array of products
  - Status: 200

- [ ] **GET** `/api/products/:id` - Get product by ID
  - Returns: product object with details
  - Status: 200, 404 (not found)

- [ ] **GET** `/api/products/search?q=query` - Search products
  - Returns: filtered products
  - Status: 200

- [ ] **GET** `/api/products/filter` - Filter products
  - Optional params: category, brand, minPrice, maxPrice
  - Returns: filtered products
  - Status: 200

- [ ] **POST** `/api/products` - Create product (Admin only)
  - Takes: product_name, brand, price, stock, description
  - Returns: product_id
  - Status: 201, 401, 403

- [ ] **PUT** `/api/products/:id` - Update product (Admin only)
  - Takes: updated fields
  - Returns: success message
  - Status: 200, 401, 403, 404

- [ ] **DELETE** `/api/products/:id` - Delete product (Admin only)
  - Returns: success message
  - Status: 200, 401, 403, 404

### Categories & Brands (Priority: MEDIUM)
- [ ] **GET** `/api/categories` - Get all categories
  - Returns: array of category names
  - Status: 200

- [ ] **GET** `/api/brands` - Get all brands
  - Returns: array of brand names
  - Status: 200

### Cart (Priority: HIGH)
- [ ] **GET** `/api/cart/:customerId` - Get user's cart
  - Returns: cart object with items array
  - Status: 200

- [ ] **POST** `/api/cart/add` - Add item to cart
  - Takes: customerId, productId, quantity
  - Returns: success message
  - Status: 200, 400

- [ ] **PUT** `/api/cart/update` - Update cart item quantity
  - Takes: cartId, productId, quantity
  - Returns: success message
  - Status: 200, 400

- [ ] **DELETE** `/api/cart/remove` - Remove item from cart
  - Takes: cartId, productId
  - Returns: success message
  - Status: 200

- [ ] **DELETE** `/api/cart/:cartId/clear` - Clear entire cart
  - Returns: success message
  - Status: 200

### Orders (Priority: HIGH)
- [ ] **POST** `/api/orders` - Create order
  - Takes: customer_id, address, total_amount, items array
  - Returns: order_id
  - Status: 201, 400

- [ ] **GET** `/api/orders/customer/:customerId` - Get user's orders
  - Returns: array of orders with items
  - Status: 200

- [ ] **GET** `/api/orders/:orderId` - Get order by ID
  - Returns: order object with items
  - Status: 200, 404

- [ ] **GET** `/api/orders` - Get all orders (Admin only)
  - Returns: array of all orders
  - Status: 200, 401, 403

- [ ] **PUT** `/api/orders/:orderId/status` - Update order status (Admin)
  - Takes: status (Pending, Shipped, Delivered, Cancelled)
  - Returns: success message
  - Status: 200, 401, 403, 404

### Customer (Priority: MEDIUM)
- [ ] **GET** `/api/customers/:customerId` - Get customer profile
  - Returns: customer object
  - Status: 200, 404

- [ ] **PUT** `/api/customers/:customerId` - Update customer profile
  - Takes: updated fields
  - Returns: success message
  - Status: 200, 400

- [ ] **DELETE** `/api/customers/:customerId` - Delete customer account
  - Returns: success message
  - Status: 200, 400 (has existing orders)

### Admin (Priority: LOW)
- [ ] **GET** `/api/admin/dashboard` - Get dashboard statistics
  - Returns: stats object
  - Status: 200, 401, 403

---

## 🧪 Testing Each Endpoint

### Testing Flow:

1. **Test Authentication First**
   ```bash
   # Signup
   POST http://localhost:5000/api/auth/signup
   Body: { "fname": "Test", "lname": "User", "email": "test@test.com", ... }
   
   # Login
   POST http://localhost:5000/api/auth/login
   Body: { "email": "test@test.com", "password": "password123" }
   
   # Save the returned token!
   ```

2. **Test Products**
   ```bash
   # Get all products
   GET http://localhost:5000/api/products
   
   # Get product by ID
   GET http://localhost:5000/api/products/1
   ```

3. **Test Cart (with token)**
   ```bash
   # Add to cart
   POST http://localhost:5000/api/cart/add
   Headers: { "Authorization": "Bearer YOUR_TOKEN" }
   Body: { "customerId": 1, "productId": 1, "quantity": 1 }
   
   # Get cart
   GET http://localhost:5000/api/cart/1
   Headers: { "Authorization": "Bearer YOUR_TOKEN" }
   ```

4. **Test Orders (with token)**
   ```bash
   # Create order
   POST http://localhost:5000/api/orders
   Headers: { "Authorization": "Bearer YOUR_TOKEN" }
   Body: { "customer_id": 1, "total_amount": 10000, ... }
   
   # Get orders
   GET http://localhost:5000/api/orders/customer/1
   Headers: { "Authorization": "Bearer YOUR_TOKEN" }
   ```

---

## 🔒 Security Checklist

- [ ] Passwords are hashed (use bcrypt)
- [ ] JWT tokens are properly signed
- [ ] SQL injection prevention (use parameterized queries)
- [ ] Input validation on all endpoints
- [ ] Rate limiting on authentication endpoints
- [ ] HTTPS in production

---

## 📊 Database Triggers & Procedures

Make sure these are working:

- [ ] **Trigger**: `trg_reduce_stock` - Reduces stock when order is placed
- [ ] **Trigger**: `trg_prevent_delete_customer` - Prevents deletion if orders exist
- [ ] **Procedure**: `place_order` - Creates order with default values
- [ ] **Procedure**: `update_order_status` - Updates order status
- [ ] **Function**: `get_total_orders` - Returns customer's total orders
- [ ] **Function**: `calculate_discount` - Calculates discount amount

---

## 🐛 Common Issues & Solutions

### Issue: CORS Error
**Solution:** Enable CORS on backend with proper headers

### Issue: 401 Unauthorized
**Solution:** Check if token is being sent in Authorization header

### Issue: Token not found
**Solution:** Verify JWT is generated and returned on login/signup

### Issue: Product images not showing
**Solution:** 
- Store full image URLs in database
- Or serve static files from backend
- Or use CDN/cloud storage

### Issue: Cart not updating
**Solution:** Check if cart APIs return updated data after modifications

---

## 🚀 Deployment Checklist

### Backend
- [ ] Environment variables for production
- [ ] Production database credentials
- [ ] JWT secret is secure
- [ ] Error logging enabled
- [ ] HTTPS enabled
- [ ] CORS configured for production domain

### Frontend
- [ ] Update API_BASE_URL to production URL
- [ ] Build production bundle: `npm run build`
- [ ] Test production build locally
- [ ] Deploy dist folder to hosting service

---

## 📞 Support

If you encounter issues:

1. Check browser console for errors
2. Check network tab in dev tools
3. Verify backend logs
4. Ensure all environment variables are set
5. Test endpoints with Postman/Thunder Client
6. Check that database has sample data

---

## ✨ Final Testing Checklist

Run through this complete user flow:

- [ ] Open http://localhost:3000
- [ ] Sign up new account
- [ ] Login with credentials
- [ ] Browse products on home page
- [ ] Search for a product
- [ ] Apply filters on products page
- [ ] Click on a product to view details
- [ ] Add product to cart
- [ ] View cart
- [ ] Update quantity in cart
- [ ] Remove item from cart
- [ ] Add items back and proceed to checkout
- [ ] Fill shipping details
- [ ] Place order
- [ ] View order in order history
- [ ] Go to profile and update details
- [ ] Logout
- [ ] Login as admin
- [ ] View admin dashboard
- [ ] Add a new product
- [ ] Edit existing product
- [ ] View all orders
- [ ] Update order status

**If all the above work, your integration is complete! 🎉**

---

**Good luck with your DBMS mini project!**
