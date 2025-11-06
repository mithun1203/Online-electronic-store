# Backend API Reference Guide

This document provides the expected request/response format for your backend API.

## Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### 1. User Login
**POST** `/auth/login`

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "customer_id": 1,
    "fname": "John",
    "lname": "Doe",
    "email": "user@example.com",
    "phone_no": "1234567890",
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  }
}
```

### 2. User Signup
**POST** `/auth/signup`

**Request:**
```json
{
  "fname": "John",
  "lname": "Doe",
  "email": "user@example.com",
  "password": "password123",
  "phone_no": "1234567890",
  "street": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001"
}
```

**Response (201):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { /* same as login */ }
}
```

### 3. Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "customer_id": 1,
  "fname": "John",
  "lname": "Doe",
  "email": "user@example.com",
  // ... other fields
}
```

---

## Product Endpoints

### 4. Get All Products
**GET** `/products?limit=10&offset=0`

**Response (200):**
```json
{
  "products": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro",
      "brand": "Apple",
      "price": 129900.00,
      "stock": 50,
      "description": "Latest iPhone with A17 Pro chip",
      "image_url": "https://example.com/iphone15.jpg"
    }
  ],
  "total": 100
}
```

### 5. Get Product by ID
**GET** `/products/:id`

**Response (200):**
```json
{
  "product_id": 1,
  "product_name": "iPhone 15 Pro",
  "brand": "Apple",
  "price": 129900.00,
  "stock": 50,
  "description": "Latest iPhone with A17 Pro chip",
  "specifications": "Display: 6.1 inch\nCamera: 48MP\nStorage: 256GB",
  "image_url": "https://example.com/iphone15.jpg"
}
```

### 6. Search Products
**GET** `/products/search?q=iphone`

**Response (200):**
```json
{
  "products": [ /* array of products */ ]
}
```

### 7. Filter Products
**GET** `/products/filter?category=Mobiles&brand=Apple&minPrice=50000&maxPrice=150000`

**Response (200):**
```json
{
  "products": [ /* filtered products */ ]
}
```

### 8. Create Product (Admin)
**POST** `/products`

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Request:**
```json
{
  "product_name": "Samsung Galaxy S24",
  "brand": "Samsung",
  "price": 79999.00,
  "stock": 100,
  "description": "Latest Samsung flagship"
}
```

**Response (201):**
```json
{
  "product_id": 2,
  "message": "Product created successfully"
}
```

### 9. Update Product (Admin)
**PUT** `/products/:id`

**Request:** Same as Create Product

**Response (200):**
```json
{
  "message": "Product updated successfully"
}
```

### 10. Delete Product (Admin)
**DELETE** `/products/:id`

**Response (200):**
```json
{
  "message": "Product deleted successfully"
}
```

---

## Category & Brand Endpoints

### 11. Get All Categories
**GET** `/categories`

**Response (200):**
```json
["Mobiles", "Laptops", "TVs", "Headphones", "Cameras", "Gaming"]
```

### 12. Get All Brands
**GET** `/brands`

**Response (200):**
```json
["Apple", "Samsung", "Sony", "LG", "Dell", "HP", "Lenovo"]
```

---

## Cart Endpoints

### 13. Get Cart
**GET** `/cart/:customerId`

**Response (200):**
```json
{
  "cart": {
    "cart_id": 1,
    "customer_id": 1,
    "added_date": "2024-10-07",
    "sub_total": 199899.00
  },
  "items": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro",
      "brand": "Apple",
      "price": 129900.00,
      "quantity": 1,
      "image_url": "https://example.com/iphone15.jpg"
    },
    {
      "product_id": 3,
      "product_name": "MacBook Pro M3",
      "brand": "Apple",
      "price": 199900.00,
      "quantity": 1,
      "image_url": "https://example.com/macbook.jpg"
    }
  ]
}
```

### 14. Add to Cart
**POST** `/cart/add`

**Request:**
```json
{
  "customerId": 1,
  "productId": 1,
  "quantity": 2
}
```

**Response (200):**
```json
{
  "message": "Product added to cart",
  "cart_id": 1
}
```

### 15. Update Cart Item
**PUT** `/cart/update`

**Request:**
```json
{
  "cartId": 1,
  "productId": 1,
  "quantity": 3
}
```

**Response (200):**
```json
{
  "message": "Cart updated successfully"
}
```

### 16. Remove from Cart
**DELETE** `/cart/remove`

**Request:**
```json
{
  "cartId": 1,
  "productId": 1
}
```

**Response (200):**
```json
{
  "message": "Item removed from cart"
}
```

---

## Order Endpoints

### 17. Create Order
**POST** `/orders`

**Request:**
```json
{
  "customer_id": 1,
  "street": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001",
  "total_amount": 235882.00,
  "status": "Pending",
  "payment_method": "COD",
  "items": [
    {
      "product_id": 1,
      "quantity": 1,
      "price": 129900.00
    },
    {
      "product_id": 3,
      "quantity": 1,
      "price": 199900.00
    }
  ]
}
```

**Response (201):**
```json
{
  "order_id": 1,
  "message": "Order placed successfully"
}
```

### 18. Get User Orders
**GET** `/orders/customer/:customerId`

**Response (200):**
```json
[
  {
    "order_id": 1,
    "order_date": "2024-10-07",
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001",
    "total_amount": 235882.00,
    "discount": 0,
    "status": "Pending",
    "items": [
      {
        "product_id": 1,
        "product_name": "iPhone 15 Pro",
        "quantity": 1,
        "price": 129900.00
      }
    ]
  }
]
```

### 19. Get All Orders (Admin)
**GET** `/orders`

**Response (200):**
```json
[
  {
    "order_id": 1,
    "customer_id": 1,
    "customer_name": "John Doe",
    "order_date": "2024-10-07",
    "total_amount": 235882.00,
    "status": "Pending"
  }
]
```

### 20. Update Order Status (Admin)
**PUT** `/orders/:orderId/status`

**Request:**
```json
{
  "status": "Shipped"
}
```

**Response (200):**
```json
{
  "message": "Order status updated successfully"
}
```

---

## Customer Endpoints

### 21. Get Customer Profile
**GET** `/customers/:customerId`

**Response (200):**
```json
{
  "customer_id": 1,
  "fname": "John",
  "lname": "Doe",
  "email": "user@example.com",
  "phone_no": "1234567890",
  "street": "123 Main St",
  "city": "Mumbai",
  "state": "Maharashtra",
  "pincode": "400001"
}
```

### 22. Update Customer Profile
**PUT** `/customers/:customerId`

**Request:**
```json
{
  "fname": "John",
  "lname": "Doe",
  "phone_no": "9876543210",
  "street": "456 New St",
  "city": "Delhi",
  "state": "Delhi",
  "pincode": "110001"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully"
}
```

---

## Admin Endpoints

### 23. Get Dashboard Stats
**GET** `/admin/dashboard`

**Response (200):**
```json
{
  "totalProducts": 150,
  "totalOrders": 250,
  "totalRevenue": 5000000,
  "pendingOrders": 25
}
```

---

## Error Responses

All endpoints should return proper error responses:

**400 Bad Request:**
```json
{
  "error": "Validation error",
  "message": "Invalid email format"
}
```

**401 Unauthorized:**
```json
{
  "error": "Unauthorized",
  "message": "Invalid token or no token provided"
}
```

**403 Forbidden:**
```json
{
  "error": "Forbidden",
  "message": "Admin access required"
}
```

**404 Not Found:**
```json
{
  "error": "Not found",
  "message": "Product not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error",
  "message": "Something went wrong"
}
```

---

## Headers

All authenticated requests should include:
```
Authorization: Bearer {jwt_token}
Content-Type: application/json
```

## CORS Configuration

Your backend should allow:
- Origins: `http://localhost:3000` (development)
- Methods: `GET, POST, PUT, DELETE, OPTIONS`
- Headers: `Content-Type, Authorization`

---

## Status Codes Reference

- **200**: Success (GET, PUT, DELETE)
- **201**: Created (POST)
- **400**: Bad Request (validation error)
- **401**: Unauthorized (no/invalid token)
- **403**: Forbidden (no permission)
- **404**: Not Found
- **500**: Internal Server Error

---

## Testing with Postman/Thunder Client

1. Create environment with `API_URL = http://localhost:5000/api`
2. After login, save token to environment
3. Add token to Authorization header for protected routes
4. Test each endpoint with sample data

---

**Note:** All prices are in paise (multiply by 100) or use DECIMAL(10,2) in database.
