# ElectroStore - Online Electronic Store Management System

A full-featured e-commerce frontend for electronic products built with React, TailwindCSS, and Vite.

## 🚀 Features

### Customer Features
- **User Authentication**: Login/Signup with validation
- **Product Browsing**: 
  - Browse all products with grid/list view
  - Filter by category, brand, and price range
  - Search products by name/category/brand
  - View detailed product information
- **Shopping Cart**: 
  - Add/remove/update items
  - Real-time price calculation with taxes
- **Checkout**: 
  - Shipping address form
  - Multiple payment options (COD/Online)
- **Order Management**: 
  - View order history
  - Track order status
- **User Profile**: View and update personal details

### Admin Features
- **Dashboard**: Overview of products, orders, and revenue
- **Product Management**: Add, edit, delete products
- **Order Management**: View and update order statuses
- **Customer Management**: View all customer accounts

### UI/UX
- Clean, modern design with blue/white/gray theme
- Fully responsive (mobile + desktop)
- Smooth animations and transitions
- Loading states and error handling
- Icons throughout the interface

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite 5
- **Styling**: TailwindCSS 3
- **Routing**: React Router 6
- **HTTP Client**: Axios
- **State Management**: Context API

## 📦 Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Configure Backend API**

Edit `src/services/api.js` and update the `API_BASE_URL`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api'; // Update with your backend URL
```

3. **Run Development Server**
```bash
npm run dev
```

The application will start at `http://localhost:3000`

## 🗄️ Backend Integration

This frontend is designed to work with a backend that has the following database structure:

### Database Tables
- **Customer**: User accounts with address details
- **Admin**: Admin accounts for management
- **Product**: Product catalog
- **Cart**: Shopping cart with items
- **Orders**: Order records
- **Payment**: Payment information
- **Shipment**: Shipping details

### Required API Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

#### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search?q=query` - Search products
- `GET /api/products/filter` - Filter products
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

#### Categories & Brands
- `GET /api/categories` - Get all categories
- `GET /api/brands` - Get all brands

#### Cart
- `GET /api/cart/:customerId` - Get user's cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove` - Remove item from cart
- `DELETE /api/cart/:cartId/clear` - Clear cart

#### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:orderId` - Get order by ID
- `GET /api/orders/customer/:customerId` - Get user orders
- `GET /api/orders` - Get all orders (Admin)
- `PUT /api/orders/:orderId/status` - Update order status (Admin)

#### Customer
- `GET /api/customers/:customerId` - Get customer profile
- `PUT /api/customers/:customerId` - Update customer profile
- `DELETE /api/customers/:customerId` - Delete customer account

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Loading.jsx
│   └── ProtectedRoute.jsx
├── context/            # React Context for state management
│   ├── AuthContext.jsx
│   └── CartContext.jsx
├── pages/              # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Categories.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── Orders.jsx
│   ├── Profile.jsx
│   └── admin/          # Admin pages
│       ├── AdminDashboard.jsx
│       ├── AdminProducts.jsx
│       └── AdminOrders.jsx
├── services/           # API service layer
│   └── api.js
├── App.jsx             # Main app with routing
├── main.jsx            # App entry point
└── index.css           # Global styles

```

## 🎨 Color Scheme

- **Primary**: Blue (#3b82f6, #2563eb, #1d4ed8)
- **Background**: Gray (#f9fafb)
- **Text**: Gray (#1f2937, #6b7280)
- **Accent Colors**: Green, Yellow, Red for status indicators

## 🔐 Authentication Flow

1. Users can sign up with email, password, and address details
2. Login stores JWT token and user data in localStorage
3. Protected routes check authentication status
4. Admin routes check for admin role
5. Token is included in all API requests via Axios interceptor

## 🛒 Shopping Flow

1. Browse products → Add to cart
2. View cart → Update quantities
3. Proceed to checkout → Enter shipping details
4. Select payment method → Place order
5. View order in order history

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px

## 🚀 Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

## 🔧 Environment Variables

Create a `.env` file in the root:

```env
VITE_API_URL=http://localhost:5000/api
```

Then update `src/services/api.js`:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL;
```

## 📝 Notes

- The frontend is fully functional and ready to integrate with your backend
- All API calls are handled through Axios with interceptors for auth
- Error handling is implemented throughout
- Loading states provide good UX
- The design is modern and follows e-commerce best practices

## 🤝 Backend Requirements

Your backend should:
1. Support JWT authentication
2. Return proper HTTP status codes
3. Include CORS headers for cross-origin requests
4. Follow RESTful API conventions
5. Return consistent JSON response formats

## 📄 License

This project is part of a DBMS mini project.

---

**Happy Coding! 🎉**
