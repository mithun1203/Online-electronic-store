# 🧪 Testing Guide

Complete guide to test all features of the Electronics Store application.

---

## 🎯 Testing Checklist

### ✅ Database Setup Tests

```sql
-- 1. Verify database exists
SHOW DATABASES LIKE 'DBMS';

-- 2. Check all tables created
USE DBMS;
SHOW TABLES;
-- Should show: Admin, Cart, Cart_Contains, Customer, Customer_Phone, 
--              Order_Includes, Orders, Payment, Product, Shipment

-- 3. Verify products
SELECT COUNT(*) FROM Product;  -- Should be 25

-- 4. Check categories
SELECT DISTINCT category FROM Product;
-- Should show 11 categories

-- 5. Verify admin account
SELECT * FROM Admin WHERE email = 'admin@gmail.com';

-- 6. Check triggers
SHOW TRIGGERS;
-- Should show: trg_reduce_stock, trg_update_shipment_status, 
--              trg_prevent_delete_customer

-- 7. Check procedures
SHOW PROCEDURE STATUS WHERE Db = 'DBMS';
-- Should show: place_order, update_order_status

-- 8. Check functions
SHOW FUNCTION STATUS WHERE Db = 'DBMS';
-- Should show: get_total_orders, calculate_discount
```

---

## 🔧 Backend API Tests

### Test 1: Server Running ✅

```bash
# Start server
node server.js

# Expected output:
# ✅ MySQL Connected Successfully!
# 🚀 Server is running!
# 📡 Backend API: http://localhost:5000
```

### Test 2: Get Products ✅

```bash
# Test in browser or curl
curl http://localhost:5000/api/products
```

**Expected**: JSON array with 25 products

### Test 3: Authentication ✅

**Admin Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"admin"}'
```

**Expected**: 
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "admin_id": 1,
    "email": "admin@gmail.com",
    "role": "admin"
  }
}
```

### Test 4: Protected Route ✅

```bash
# Without token - should fail
curl http://localhost:5000/api/admin/dashboard

# With token - should work
curl http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🎨 Frontend Tests

### Test 1: Frontend Running ✅

```bash
npm run dev
```

**Expected**:
```
VITE v5.0.8  ready in 500 ms
➜  Local:   http://localhost:3000/
```

### Test 2: Home Page ✅

1. Open http://localhost:3000
2. **Expected**: 
   - Navbar with logo
   - Product grid with 25 products
   - Product images displayed
   - Prices showing
   - Footer

### Test 3: Product Search ✅

1. Use search bar: "iPhone"
2. **Expected**: Only iPhone products shown

### Test 4: Category Filter ✅

1. Click "Smartphones" category
2. **Expected**: Only smartphone products
3. Click "Laptops"
4. **Expected**: Only laptop products

---

## 👤 Customer Journey Tests

### Test Sequence 1: New Customer Signup ✅

**Step 1: Register**
1. Click "Sign Up"
2. Fill form:
   - First Name: Test
   - Last Name: User
   - Email: test@example.com
   - Password: test123
   - Phone: 9876543210
   - Address fields
3. Click "Sign Up"
4. **Expected**: Redirect to home, logged in

**Step 2: Browse Products**
1. View products on home page
2. Click on "iPhone 15 Pro Max"
3. **Expected**: Product details page with:
   - Image
   - Price
   - Description
   - Stock status
   - Add to Cart button

**Step 3: Add to Cart**
1. Click "Add to Cart"
2. **Expected**: Success message
3. Click cart icon
4. **Expected**: Cart shows product

**Step 4: Update Cart**
1. Change quantity to 2
2. **Expected**: Subtotal updates automatically
3. Click "Remove"
4. **Expected**: Item removed

**Step 5: Place Order**
1. Add products back to cart
2. Click "Checkout"
3. Fill shipping address
4. Select payment method
5. Click "Place Order"
6. **Expected**: 
   - Order confirmation
   - Tracking number displayed
   - Cart cleared

**Step 6: View Order History**
1. Go to "Orders" page
2. **Expected**: 
   - Order listed
   - Order details
   - Tracking number
   - Payment status
   - Shipment status

---

## 👨‍💼 Admin Journey Tests

### Test Sequence 2: Admin Functions ✅

**Step 1: Admin Login**
1. Logout if logged in
2. Login with:
   - Email: admin@gmail.com
   - Password: admin
3. **Expected**: Redirect to admin dashboard

**Step 2: Dashboard Overview**
1. View dashboard
2. **Expected**: 
   - Total Products: 25
   - Total Orders: (varies)
   - Revenue: (varies)
   - Pending Orders: (varies)
   - Total Customers: (varies)

**Step 3: Add Product**
1. Go to "Products Management"
2. Click "Add Product"
3. Fill form:
   - Name: Test Product
   - Brand: Test Brand
   - Category: Smartphones
   - Price: 9999.00
   - Stock: 10
   - Description: Test description
4. Click "Add"
5. **Expected**: Product appears in list

**Step 4: Update Product**
1. Click "Edit" on a product
2. Change price to 8999.00
3. Click "Update"
4. **Expected**: Price updated

**Step 5: Low Stock Alert**
1. Update a product stock to 5
2. Go to dashboard
3. **Expected**: Low stock warning visible

**Step 6: Manage Orders**
1. Go to "Orders Management"
2. **Expected**: All orders listed with:
   - Customer name
   - Order date
   - Status
   - Tracking number
3. Click "Update Status" on an order
4. Change status to "Shipped"
5. Click "Update"
6. **Expected**: Status updated

**Step 7: View Customers**
1. Go to "Customers"
2. **Expected**: List of all customers

---

## 🔍 Database Trigger Tests

### Trigger Test 1: Stock Reduction ✅

**Before Test:**
```sql
SELECT stock FROM Product WHERE product_id = 1;
-- Note the stock value (e.g., 50)
```

**Test Action:**
1. Login as customer
2. Add iPhone (product_id = 1) to cart (quantity: 2)
3. Place order

**After Test:**
```sql
SELECT stock FROM Product WHERE product_id = 1;
-- Should be reduced by 2 (e.g., 48)
```

**Expected**: ✅ Stock automatically reduced by 2

---

### Trigger Test 2: Shipment Status Update ✅

**Before Test:**
```sql
SELECT o.order_id, o.status, s.status as shipment_status
FROM Orders o
JOIN Shipment s ON o.order_id = s.order_id
WHERE o.order_id = 1;
-- Both should be 'Pending'
```

**Test Action:**
1. Login as admin
2. Update order status to "Shipped"

**After Test:**
```sql
SELECT o.order_id, o.status, s.status as shipment_status
FROM Orders o
JOIN Shipment s ON o.order_id = s.order_id
WHERE o.order_id = 1;
-- Both should be 'Shipped'
```

**Expected**: ✅ Shipment status automatically updates

---

### Trigger Test 3: Customer Delete Protection ✅

**Setup:**
```sql
-- Ensure customer has orders
SELECT * FROM Orders WHERE customer_id = 1;
```

**Test Action:**
```sql
DELETE FROM Customer WHERE customer_id = 1;
```

**Expected Result**:
```
Error Code: 1644. Cannot delete customer with existing orders
```

**Expected**: ✅ Customer NOT deleted (protected)

---

## 📦 Stored Procedure Tests

### Procedure Test 1: place_order ✅

```sql
-- Call procedure
CALL place_order(1, 1, 25000.00, 'Pending', 
                'Test Street', 'Bangalore', 'Karnataka', '560001');

-- Check result
SELECT * FROM Orders ORDER BY order_id DESC LIMIT 1;
```

**Expected**: ✅ New order created with all details

---

### Procedure Test 2: update_order_status ✅

```sql
-- Update order status
CALL update_order_status(1, 'Delivered');

-- Check result
SELECT status FROM Orders WHERE order_id = 1;
```

**Expected**: ✅ Status changed to 'Delivered'

---

## 🧮 Function Tests

### Function Test 1: get_total_orders ✅

```sql
-- Test function
SELECT get_total_orders(1) as total_orders;
```

**Expected**: Returns count of orders for customer 1

---

### Function Test 2: calculate_discount ✅

```sql
-- Test discount calculation (10% off 10000)
SELECT calculate_discount(10000.00, 10) as discounted_price;
```

**Expected**: Returns 9000.00

---

## 🛡️ Security Tests

### Test 1: Unauthenticated Access ✅

```bash
# Try to access cart without login
curl http://localhost:5000/api/cart/1
```

**Expected**: 401 Unauthorized

---

### Test 2: Customer Accessing Admin Route ✅

```bash
# Login as customer, get token
# Try to access admin dashboard
curl http://localhost:5000/api/admin/dashboard \
  -H "Authorization: Bearer CUSTOMER_TOKEN"
```

**Expected**: 403 Forbidden

---

### Test 3: SQL Injection Prevention ✅

```bash
# Try SQL injection in search
curl "http://localhost:5000/api/products/search?q=' OR '1'='1"
```

**Expected**: No error, returns empty or valid results (SQL injection blocked)

---

### Test 4: Password Hashing ✅

```sql
-- Check password is hashed
SELECT password FROM Customer WHERE email = 'test@example.com';
```

**Expected**: Password starts with `$2b$10$` (bcrypt hash)

---

## 📊 Performance Tests

### Test 1: Database Connection Pool ✅

```bash
# Make 10 simultaneous requests
for i in {1..10}; do
  curl http://localhost:5000/api/products &
done
wait
```

**Expected**: All requests complete successfully

---

### Test 2: Cart Subtotal Calculation ✅

1. Add 3 different products to cart
2. Check cart

**Expected**: Subtotal correctly calculated:
```
Subtotal = (Product1.price × quantity1) + 
           (Product2.price × quantity2) + 
           (Product3.price × quantity3)
```

---

## 🎯 Integration Tests

### Test 1: Complete Order Flow ✅

**Full workflow test:**

1. **Customer registers** ✅
2. **Browses products** ✅
3. **Adds to cart** ✅
4. **Places order** ✅
   - Order created ✅
   - Stock reduced (trigger) ✅
   - Payment created ✅
   - Shipment created ✅
   - Tracking number generated ✅
   - Cart cleared ✅
5. **Admin views order** ✅
6. **Admin updates status** ✅
   - Shipment status auto-updates (trigger) ✅
7. **Customer checks order history** ✅
   - Sees updated status ✅
   - Sees tracking number ✅

---

### Test 2: Product Stock Management ✅

1. Admin adds product with stock = 10
2. Customer orders 5 units
3. Check stock (should be 5)
4. Customer orders 5 more units
5. Check stock (should be 0)
6. Try to order again
7. **Expected**: Should see "Out of Stock"

---

## 📱 Responsive Design Tests

### Test on Different Screen Sizes ✅

1. **Desktop (1920×1080)**: Full layout
2. **Tablet (768×1024)**: Responsive grid
3. **Mobile (375×667)**: Mobile menu

**Check**:
- Navbar responsive
- Product grid adjusts
- Forms readable
- Buttons accessible

---

## 🐛 Error Handling Tests

### Test 1: Invalid Product ID ✅

```bash
curl http://localhost:5000/api/products/99999
```

**Expected**: 404 Not Found

---

### Test 2: Invalid Login ✅

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"wrong@email.com","password":"wrongpass"}'
```

**Expected**: 401 Invalid email or password

---

### Test 3: Empty Cart Checkout ✅

1. Go to cart
2. Click "Checkout" with empty cart
3. **Expected**: Error message or disabled button

---

## ✅ Final Verification Checklist

- [ ] Database setup complete
- [ ] All triggers working
- [ ] All procedures working
- [ ] All functions working
- [ ] Backend server running
- [ ] Frontend running
- [ ] Can register customer
- [ ] Can login (customer & admin)
- [ ] Products display correctly
- [ ] Can add to cart
- [ ] Cart subtotal calculates
- [ ] Can place order
- [ ] Stock reduces automatically
- [ ] Shipment created with tracking
- [ ] Payment record created
- [ ] Admin can view orders
- [ ] Admin can update status
- [ ] Shipment status auto-updates
- [ ] Can view order history
- [ ] Protected routes work
- [ ] Password hashing works
- [ ] JWT authentication works

---

## 📈 Test Results Template

Use this to record your test results:

```
TEST SESSION: [Date]

✅ Database Tests: PASS
✅ Backend API Tests: PASS
✅ Frontend Tests: PASS
✅ Customer Journey: PASS
✅ Admin Journey: PASS
✅ Trigger Tests: PASS
✅ Procedure Tests: PASS
✅ Function Tests: PASS
✅ Security Tests: PASS
✅ Integration Tests: PASS

TOTAL: 10/10 PASSED

Notes:
- [Any observations]
- [Performance notes]
- [Issues found and fixed]
```

---

## 🎉 All Tests Passed!

If all tests above pass, your application is **fully functional** and ready for:
- ✅ Academic submission
- ✅ Portfolio showcase
- ✅ Further development
- ✅ Deployment

---

**Happy Testing! 🚀**
