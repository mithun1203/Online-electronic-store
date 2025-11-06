# Electronics Store API Documentation

Complete API documentation for the Electronics Devices Shopping Management System.

**Base URL:** `http://localhost:5000/api`

**Authentication:** Most endpoints require JWT Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Table of Contents
1. [Authentication](#authentication)
2. [Products](#products)
3. [Categories & Brands](#categories--brands)
4. [Cart](#cart)
5. [Orders](#orders)
6. [Payments](#payments)
7. [Shipments](#shipments)
8. [Customers](#customers)
9. [Admin](#admin)

---

## Authentication

### User Signup
**POST** `/auth/signup`

Create a new customer account with hashed password.

**Request Body:**
```json
{
  "fname": "John",
  "lname": "Doe",
  "email": "john.doe@example.com",
  "password": "securePassword123",
  "phone_no": "9876543210",
  "street": "123 Main Street",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560001"
}
```

**Response:** `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "customer_id": 1,
    "fname": "John",
    "lname": "Doe",
    "email": "john.doe@example.com",
    "phone_no": "9876543210",
    "street": "123 Main Street",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001"
  }
}
```

---

### User Login
**POST** `/auth/login`

Login for both customers and admins using bcrypt password verification.

**Request Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "securePassword123"
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "customer_id": 1,
    "fname": "John",
    "lname": "Doe",
    "email": "john.doe@example.com",
    "phone_no": "9876543210",
    "role": "customer"
  }
}
```

**Admin Login Example:**
```json
{
  "email": "admin@gmail.com",
  "password": "admin"
}
```

Admin Response includes `admin_id` and `role: "admin"`.

---

### Get Current User
**GET** `/auth/me`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "customer_id": 1,
  "email": "john.doe@example.com",
  "role": "customer"
}
```

---

### Logout
**POST** `/auth/logout`

**Response:** `200 OK`
```json
{
  "message": "Logged out successfully"
}
```

---

## Products

### Get All Products
**GET** `/products`

**Query Parameters:**
- `limit` (optional): Number of products (default: 100)
- `offset` (optional): Pagination offset (default: 0)

**Response:** `200 OK`
```json
{
  "products": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro Max",
      "image_url": "https://store.storeimages.cdn-apple.com/...",
      "description": "Latest iPhone with A17 Pro chip",
      "brand": "Apple",
      "category": "Smartphones",
      "price": 129900.00,
      "stock": 50
    }
  ],
  "total": 25
}
```

---

### Get Product by ID
**GET** `/products/:id`

**Response:** `200 OK`
```json
{
  "product_id": 1,
  "product_name": "iPhone 15 Pro Max",
  "image_url": "https://...",
  "description": "Latest iPhone with A17 Pro chip",
  "brand": "Apple",
  "category": "Smartphones",
  "price": 129900.00,
  "stock": 50
}
```

---

### Search Products
**GET** `/products/search`

**Query Parameters:**
- `q` (required): Search query

**Example:** `/products/search?q=iPhone`

**Response:** `200 OK`
```json
{
  "products": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro Max",
      "brand": "Apple",
      "category": "Smartphones",
      "price": 129900.00,
      "stock": 50
    }
  ]
}
```

---

### Filter Products
**GET** `/products/filter`

**Query Parameters:**
- `category` (optional): "Smartphones", "Laptops", "Audio", etc.
- `brand` (optional): "Apple", "Samsung", "Sony", etc.
- `minPrice` (optional): Minimum price
- `maxPrice` (optional): Maximum price

**Example:** `/products/filter?category=Smartphones&brand=Apple&maxPrice=150000`

**Response:** `200 OK`
```json
{
  "products": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro Max",
      "brand": "Apple",
      "category": "Smartphones",
      "price": 129900.00,
      "stock": 50
    }
  ]
}
```

---

### Create Product (Admin Only)
**POST** `/products`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "product_name": "Samsung Galaxy S24 Ultra",
  "brand": "Samsung",
  "category": "Smartphones",
  "price": 119999.00,
  "stock": 75,
  "description": "Flagship Android smartphone with S Pen",
  "image_url": "https://images.samsung.com/..."
}
```

**Response:** `201 Created`
```json
{
  "product_id": 26,
  "message": "Product created successfully"
}
```

---

### Update Product (Admin Only)
**PUT** `/products/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "product_name": "Samsung Galaxy S24 Ultra",
  "brand": "Samsung",
  "category": "Smartphones",
  "price": 114999.00,
  "stock": 80,
  "description": "Updated description",
  "image_url": "https://..."
}
```

**Response:** `200 OK`
```json
{
  "message": "Product updated successfully"
}
```

---

### Delete Product (Admin Only)
**DELETE** `/products/:id`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
{
  "message": "Product deleted successfully"
}
```

---

## Categories & Brands

### Get All Categories
**GET** `/categories`

**Response:** `200 OK`
```json
[
  "Accessories",
  "Audio",
  "Cameras",
  "Gaming",
  "Laptops",
  "Networking",
  "Smartphones",
  "Storage",
  "Tablets",
  "Televisions",
  "Wearables"
]
```

---

### Get All Brands
**GET** `/brands`

**Response:** `200 OK`
```json
[
  "Apple",
  "Asus",
  "Bose",
  "Canon",
  "Dell",
  "HP",
  "JBL",
  "LG",
  "Logitech",
  "Microsoft",
  "Razer",
  "Samsung",
  "Sony",
  "TP-Link",
  "Western Digital"
]
```

---

## Cart

### Get Cart
**GET** `/cart/:customerId`

**Headers:** `Authorization: Bearer <token>`

Creates cart if it doesn't exist. Returns cart with all items including product details.

**Response:** `200 OK`
```json
{
  "cart": {
    "cart_id": 1,
    "customer_id": 1,
    "added_date": "2025-10-14",
    "sub_total": 154899.00
  },
  "items": [
    {
      "cart_id": 1,
      "product_id": 1,
      "quantity": 1,
      "product_name": "iPhone 15 Pro Max",
      "brand": "Apple",
      "price": 129900.00,
      "image_url": "https://...",
      "stock": 50
    },
    {
      "cart_id": 1,
      "product_id": 8,
      "quantity": 1,
      "product_name": "AirPods Pro 2nd Gen",
      "brand": "Apple",
      "price": 24999.00,
      "image_url": "https://...",
      "stock": 150
    }
  ]
}
```

---

### Add to Cart
**POST** `/cart/add`

**Headers:** `Authorization: Bearer <token>`

Automatically updates cart subtotal after adding item.

**Request Body:**
```json
{
  "customerId": 1,
  "productId": 1,
  "quantity": 1
}
```

**Response:** `200 OK`
```json
{
  "message": "Product added to cart",
  "cart_id": 1
}
```

---

### Update Cart Item
**PUT** `/cart/update`

**Headers:** `Authorization: Bearer <token>`

Automatically recalculates cart subtotal.

**Request Body:**
```json
{
  "cartId": 1,
  "productId": 1,
  "quantity": 2
}
```

**Response:** `200 OK`
```json
{
  "message": "Cart updated successfully"
}
```

---

### Remove from Cart
**DELETE** `/cart/remove`

**Headers:** `Authorization: Bearer <token>`

Automatically updates cart subtotal after removal.

**Request Body:**
```json
{
  "cartId": 1,
  "productId": 1
}
```

**Response:** `200 OK`
```json
{
  "message": "Item removed from cart"
}
```

---

### Clear Cart
**DELETE** `/cart/:cartId/clear`

**Headers:** `Authorization: Bearer <token>`

Removes all items and sets subtotal to 0.

**Response:** `200 OK`
```json
{
  "message": "Cart cleared successfully"
}
```

---

## Orders

### Create Order
**POST** `/orders`

**Headers:** `Authorization: Bearer <token>`

**Uses:** `place_order` stored procedure

**Automatic Actions:**
1. Creates order entry using stored procedure
2. Inserts order items
3. **Reduces product stock** (via `trg_reduce_stock` trigger)
4. Creates payment entry
5. Creates shipment entry with auto-generated tracking number
6. Clears the shopping cart

**Request Body:**
```json
{
  "customer_id": 1,
  "street": "123 Main Street",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560001",
  "total_amount": 154899.00,
  "status": "Pending",
  "paymentMethod": "Credit Card",
  "items": [
    {
      "product_id": 1,
      "quantity": 1,
      "price": 129900.00
    },
    {
      "product_id": 8,
      "quantity": 1,
      "price": 24999.00
    }
  ]
}
```

**Response:** `201 Created`
```json
{
  "order_id": 1,
  "tracking_no": "TRK1728896400123",
  "message": "Order placed successfully"
}
```

---

### Get Customer Orders
**GET** `/orders/customer/:customerId`

**Headers:** `Authorization: Bearer <token>`

Returns all orders with items, payment info, and shipment tracking.

**Response:** `200 OK`
```json
[
  {
    "order_id": 1,
    "order_date": "2025-10-14",
    "street": "123 Main Street",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001",
    "total_amount": 154899.00,
    "discount": 0,
    "status": "Pending",
    "customer_id": 1,
    "admin_id": 1,
    "tracking_no": "TRK1728896400123",
    "courier": "BlueDart Express",
    "estimated_delivery_date": "2025-10-21",
    "shipment_status": "Pending",
    "payment_id": 1,
    "payment_method": "Credit Card",
    "payment_status": "Completed",
    "items": [
      {
        "product_id": 1,
        "quantity": 1,
        "price": 129900.00,
        "product_name": "iPhone 15 Pro Max"
      }
    ]
  }
]
```

---

### Get All Orders (Admin Only)
**GET** `/orders`

**Headers:** `Authorization: Bearer <admin_token>`

Returns all orders with customer details, payment, and shipment info.

**Response:** `200 OK`
```json
[
  {
    "order_id": 1,
    "order_date": "2025-10-14",
    "street": "123 Main Street",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001",
    "total_amount": 154899.00,
    "status": "Pending",
    "customer_id": 1,
    "fname": "John",
    "lname": "Doe",
    "email": "john.doe@example.com",
    "tracking_no": "TRK1728896400123",
    "shipment_status": "Pending",
    "payment_method": "Credit Card",
    "payment_status": "Completed"
  }
]
```

---

### Update Order Status (Admin Only)
**PUT** `/orders/:orderId/status`

**Headers:** `Authorization: Bearer <admin_token>`

**Uses:** `update_order_status` stored procedure

**Automatic Actions:**
- Updates order status using stored procedure
- **Automatically updates shipment status** (via `trg_update_shipment_status` trigger)

**Request Body:**
```json
{
  "status": "Shipped"
}
```

**Allowed Status Values:**
- `Pending`
- `Shipped`
- `Delivered`
- `Cancelled`

**Response:** `200 OK`
```json
{
  "message": "Order status updated successfully"
}
```

**Note:** When you change order status to "Shipped", the shipment status automatically updates to "Shipped" via the database trigger.

---

## Payments

### Create Payment
**POST** `/payments`

**Headers:** `Authorization: Bearer <token>`

Usually created automatically during order placement.

**Request Body:**
```json
{
  "order_id": 1,
  "method": "Credit Card",
  "amount": 154899.00,
  "status": "Completed"
}
```

**Payment Methods:**
- Credit Card
- Debit Card
- UPI
- Net Banking
- Cash on Delivery

**Response:** `201 Created`
```json
{
  "payment_id": 1,
  "message": "Payment created successfully"
}
```

---

### Get Payment by Order ID
**GET** `/payments/order/:orderId`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "payment_id": 1,
  "order_id": 1,
  "payment_date": "2025-10-14",
  "method": "Credit Card",
  "amount": 154899.00,
  "status": "Completed"
}
```

---

### Update Payment Status
**PUT** `/payments/:paymentId/status`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "status": "Completed"
}
```

**Status Values:**
- Pending
- Completed
- Failed
- Refunded

**Response:** `200 OK`
```json
{
  "message": "Payment status updated successfully"
}
```

---

## Shipments

### Create Shipment (Admin Only)
**POST** `/shipments`

**Headers:** `Authorization: Bearer <admin_token>`

Usually created automatically during order placement.

**Request Body:**
```json
{
  "order_id": 1,
  "courier": "BlueDart Express",
  "tracking_no": "TRK1728896400123",
  "estimated_delivery_date": "2025-10-21",
  "status": "Pending"
}
```

**Courier Options:**
- BlueDart Express
- DTDC
- FedEx
- Delhivery
- India Post

**Response:** `201 Created`
```json
{
  "shipment_id": 1,
  "message": "Shipment created successfully"
}
```

---

### Get Shipment by Order ID
**GET** `/shipments/order/:orderId`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "shipment_id": 1,
  "order_id": 1,
  "dispatch_date": "2025-10-14",
  "courier": "BlueDart Express",
  "tracking_no": "TRK1728896400123",
  "estimated_delivery_date": "2025-10-21",
  "status": "Pending"
}
```

---

### Track Shipment
**GET** `/shipments/track/:trackingNo`

Public endpoint - no authentication required.

**Example:** `/shipments/track/TRK1728896400123`

**Response:** `200 OK`
```json
{
  "shipment_id": 1,
  "order_id": 1,
  "dispatch_date": "2025-10-14",
  "courier": "BlueDart Express",
  "tracking_no": "TRK1728896400123",
  "estimated_delivery_date": "2025-10-21",
  "status": "Shipped"
}
```

---

### Update Shipment Status (Admin Only)
**PUT** `/shipments/:shipmentId/status`

**Headers:** `Authorization: Bearer <admin_token>`

**Request Body:**
```json
{
  "status": "Shipped"
}
```

**Status Values:**
- Pending
- Shipped
- In Transit
- Out for Delivery
- Delivered
- Returned

**Response:** `200 OK`
```json
{
  "message": "Shipment status updated successfully"
}
```

---

## Customers

### Get Customer Profile
**GET** `/customers/:customerId`

**Headers:** `Authorization: Bearer <token>`

**Response:** `200 OK`
```json
{
  "customer_id": 1,
  "fname": "John",
  "lname": "Doe",
  "email": "john.doe@example.com",
  "phone_no": "9876543210",
  "street": "123 Main Street",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560001"
}
```

---

### Update Customer Profile
**PUT** `/customers/:customerId`

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "fname": "John",
  "lname": "Doe",
  "phone_no": "9876543210",
  "street": "456 New Street",
  "city": "Bangalore",
  "state": "Karnataka",
  "pincode": "560002"
}
```

**Response:** `200 OK`
```json
{
  "message": "Profile updated successfully"
}
```

---

## Admin

### Get Dashboard Stats (Admin Only)
**GET** `/admin/dashboard`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
{
  "totalProducts": 25,
  "totalOrders": 15,
  "totalRevenue": 2500000.00,
  "pendingOrders": 5,
  "totalCustomers": 10
}
```

---

### Get All Customers (Admin Only)
**GET** `/admin/customers`

**Headers:** `Authorization: Bearer <admin_token>`

**Response:** `200 OK`
```json
[
  {
    "customer_id": 1,
    "fname": "John",
    "lname": "Doe",
    "email": "john.doe@example.com",
    "phone_no": "9876543210",
    "street": "123 Main Street",
    "city": "Bangalore",
    "state": "Karnataka",
    "pincode": "560001"
  }
]
```

---

### Get Low Stock Products (Admin Only)
**GET** `/admin/low-stock`

**Headers:** `Authorization: Bearer <admin_token>`

**Query Parameters:**
- `threshold` (optional): Stock threshold (default: 10)

**Example:** `/admin/low-stock?threshold=20`

**Response:** `200 OK`
```json
[
  {
    "product_id": 6,
    "product_name": "LG OLED 65\" C3 TV",
    "brand": "LG",
    "category": "Televisions",
    "price": 159999.00,
    "stock": 15,
    "image_url": "https://..."
  }
]
```

---

## Error Responses

All endpoints may return the following error responses:

### 400 Bad Request
```json
{
  "error": "All required fields must be provided"
}
```

### 401 Unauthorized
```json
{
  "error": "Access token required"
}
```

### 403 Forbidden
```json
{
  "error": "Admin access required"
}
```

### 404 Not Found
```json
{
  "error": "Product not found"
}
```

### 409 Conflict
```json
{
  "error": "Email already registered"
}
```

### 500 Internal Server Error
```json
{
  "error": "Database error message"
}
```

---

## Database Features Used

### Triggers

#### 1. `trg_reduce_stock`
**When:** After insert on `Order_Includes`

**Action:** Automatically reduces product stock when order items are added

**Example:** When customer orders 2 iPhones, the stock is automatically reduced by 2

---

#### 2. `trg_update_shipment_status`
**When:** After update on `Orders`

**Action:** Automatically updates shipment status when order status changes

**Example:** When admin changes order status to "Shipped", shipment status automatically becomes "Shipped"

---

#### 3. `trg_prevent_delete_customer`
**When:** Before delete on `Customer`

**Action:** Prevents deletion of customers who have existing orders

**Example:** Trying to delete a customer with orders will return an error

---

### Stored Procedures

#### 1. `place_order`
**Called by:** POST `/orders` endpoint

**Parameters:**
- `p_customer_id` (INT)
- `p_admin_id` (INT)
- `p_total_amount` (DECIMAL)
- `p_status` (VARCHAR)
- `p_street` (VARCHAR)
- `p_city` (VARCHAR)
- `p_state` (VARCHAR)
- `p_pincode` (VARCHAR)

**Usage Example in SQL:**
```sql
CALL place_order(1, 1, 154899.00, 'Pending', '123 Main St', 'Bangalore', 'Karnataka', '560001');
```

---

#### 2. `update_order_status`
**Called by:** PUT `/orders/:orderId/status` endpoint

**Parameters:**
- `p_order_id` (INT)
- `p_new_status` (VARCHAR)

**Usage Example in SQL:**
```sql
CALL update_order_status(1, 'Shipped');
```

---

### Functions

#### 1. `get_total_orders`
**Returns:** Total number of orders for a customer

**Parameters:**
- `p_customer_id` (INT)

**Returns:** INT

**Usage Example in SQL:**
```sql
SELECT get_total_orders(1);
-- Returns: 5
```

---

#### 2. `calculate_discount`
**Returns:** Discounted price based on percentage

**Parameters:**
- `p_price` (DECIMAL)
- `p_discount` (DECIMAL - percentage)

**Returns:** DECIMAL

**Usage Example in SQL:**
```sql
SELECT calculate_discount(10000.00, 10);
-- Returns: 9000.00 (10% off)
```

---

## Testing the API

### Using cURL

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gmail.com","password":"admin"}'
```

**Get Products:**
```bash
curl http://localhost:5000/api/products
```

**Get Products with Auth:**
```bash
curl http://localhost:5000/api/products \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Add to Cart:**
```bash
curl -X POST http://localhost:5000/api/cart/add \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"customerId":1,"productId":1,"quantity":1}'
```

---

### Using Postman

1. **Import Collection**: Create a new collection called "Electronics Store API"

2. **Set Environment Variable**:
   - `base_url`: `http://localhost:5000/api`
   - `token`: (will be set after login)

3. **Login Request**:
   - POST `{{base_url}}/auth/login`
   - Body: `{"email":"admin@gmail.com","password":"admin"}`
   - Test Script: `pm.environment.set("token", pm.response.json().token);`

4. **Authenticated Requests**:
   - Authorization tab: Bearer Token
   - Token: `{{token}}`

---

## Admin Credentials

**Default Admin Account:**
- Email: `admin@gmail.com`
- Password: `admin`

**Note:** Password is hashed in database using bcrypt with salt rounds = 10

---

## Cart Subtotal Calculation

The cart subtotal is **automatically calculated** using the following SQL:

```sql
UPDATE Cart c
SET sub_total = (
  SELECT COALESCE(SUM(cc.quantity * p.price), 0)
  FROM Cart_Contains cc
  JOIN Product p ON cc.product_id = p.product_id
  WHERE cc.cart_id = ?
)
WHERE c.cart_id = ?
```

This runs automatically when:
- Items are added to cart
- Item quantities are updated
- Items are removed from cart

---

## Important Notes

1. **JWT Tokens**: Expire after 24 hours
2. **Password Security**: All passwords hashed with bcrypt (10 rounds)
3. **Auto Stock Reduction**: Products stock reduced automatically via trigger when orders are placed
4. **Auto Shipment Update**: Shipment status updates automatically when order status changes
5. **Cart Persistence**: Cart data persists in database across sessions
6. **Tracking Numbers**: Auto-generated format: `TRK{timestamp}{random3digits}`
7. **Estimated Delivery**: Automatically set to 7 days from order date
8. **Default Courier**: BlueDart Express
9. **Default Admin ID**: 1 (for order placement)

---

**Last Updated:** October 14, 2025
**API Version:** 1.0.0
