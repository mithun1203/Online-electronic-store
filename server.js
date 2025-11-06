import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import RecommendationEngine from './recommendationEngine.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:5173'],
  credentials: true
}));
app.use(express.json());

// MySQL Connection Pool
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123890',
  database: process.env.DB_NAME || 'DBMS',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Initialize AI Recommendation Engine
const recommendationEngine = new RecommendationEngine(db);

// Test Database Connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Database connection failed:', err.message);
  } else {
    console.log('✅ MySQL Connected Successfully!');
    console.log('🤖 AI Recommendation Engine Initialized!');
    connection.release();
  }
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Middleware to verify admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
};

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// User Signup
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { fname, lname, email, password, phone_no, street, city, state, pincode } = req.body;

    // Validation
    if (!fname || !lname || !email || !password || !phone_no) {
      return res.status(400).json({ error: 'All required fields must be provided' });
    }

    // Check if email already exists
    db.query('SELECT * FROM Customer WHERE email = ?', [email], async (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (results.length > 0) {
        return res.status(409).json({ error: 'Email already registered' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert new customer
      const sql = `INSERT INTO Customer (fname, lname, email, password, phone_no, street, city, state, pincode) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
      const values = [fname, lname, email, hashedPassword, phone_no, street || '', city || '', state || '', pincode || ''];

      db.query(sql, values, (err, result) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        const customer_id = result.insertId;
        const token = jwt.sign({ customer_id, email, role: 'customer' }, JWT_SECRET, { expiresIn: '24h' });

        const user = {
          customer_id,
          fname,
          lname,
          email,
          phone_no,
          street,
          city,
          state,
          pincode
        };

        res.status(201).json({ token, user });
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// User Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // Check in Customer table
    db.query('SELECT * FROM Customer WHERE email = ?', [email], async (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (results.length > 0) {
        const user = results[0];
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
          return res.status(401).json({ error: 'Invalid email or password' });
        }

        const token = jwt.sign(
          { customer_id: user.customer_id, email: user.email, role: 'customer' },
          JWT_SECRET,
          { expiresIn: '24h' }
        );

        delete user.password;
        // Add role to user object
        const userObj = { ...user, role: 'customer' };
        return res.json({ token, user: userObj });
      }

      // Check in Admin table
      db.query('SELECT * FROM Admin WHERE email = ?', [email], async (err, adminResults) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        if (adminResults.length === 0) {
          return res.status(401).json({ error: 'Invalid email or password' });
        }

        const admin = adminResults[0];
          // Some DBs / imports may have the password column named with different casing
          const adminPassword = admin.password || admin.Password || admin.pass || admin.Pass;

          // Ensure we pass a string to bcrypt.compare (avoid undefined)
          const validPassword = await bcrypt.compare(password, adminPassword || '');

          if (!validPassword) {
            return res.status(401).json({ error: 'Invalid email or password' });
          }

          const token = jwt.sign(
            { admin_id: admin.admin_id, email: admin.email, role: 'admin' },
            JWT_SECRET,
            { expiresIn: '24h' }
          );

          // Remove any password-like fields before returning the admin object
          if (admin.password) delete admin.password;
          if (admin.Password) delete admin.Password;
          if (admin.pass) delete admin.pass;
          if (admin.Pass) delete admin.Pass;

          // Make sure the returned user carries admin role info
          const userObj = { ...admin, role: 'admin' };
          res.json({ token, user: userObj });
      });
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get Current User
app.get('/api/auth/me', authenticateToken, (req, res) => {
  res.json(req.user);
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

// ============================================
// PRODUCT ROUTES
// ============================================

// Search Products (MUST come before /api/products/:id)
app.get('/api/products/search', (req, res) => {
  const { q } = req.query;
  const sql = 'SELECT * FROM Product WHERE product_name LIKE ? OR brand LIKE ?';
  const searchTerm = `%${q}%`;
  
  db.query(sql, [searchTerm, searchTerm], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ products: results });
  });
});

// Filter Products (MUST come before /api/products/:id)
app.get('/api/products/filter', (req, res) => {
  const { category, brand, minPrice, maxPrice } = req.query;
  
  let sql = 'SELECT * FROM Product WHERE 1=1';
  const params = [];

  if (category) {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (brand) {
    sql += ' AND brand = ?';
    params.push(brand);
  }
  if (minPrice) {
    sql += ' AND price >= ?';
    params.push(parseFloat(minPrice));
  }
  if (maxPrice) {
    sql += ' AND price <= ?';
    params.push(parseFloat(maxPrice));
  }

  db.query(sql, params, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ products: results });
  });
});

// Get All Products
app.get('/api/products', (req, res) => {
  const { limit = 100, offset = 0 } = req.query;
  
  const sql = 'SELECT * FROM Product LIMIT ? OFFSET ?';
  db.query(sql, [parseInt(limit), parseInt(offset)], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ products: results, total: results.length });
  });
});

// Get Product by ID (MUST come AFTER search and filter)
app.get('/api/products/:id', (req, res) => {
  const sql = 'SELECT * FROM Product WHERE product_id = ?';
  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(results[0]);
  });
});

// Create Product (Admin)
app.post('/api/products', authenticateToken, isAdmin, (req, res) => {
  const { product_name, brand, category, price, stock, description, image_url } = req.body;

  const sql = 'INSERT INTO Product (product_name, brand, category, price, stock, description, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.query(sql, [product_name, brand, category || null, price, stock, description || null, image_url || null], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ product_id: result.insertId, message: 'Product created successfully' });
  });
});

// Update Product (Admin)
app.put('/api/products/:id', authenticateToken, isAdmin, (req, res) => {
  const { product_name, brand, category, price, stock, description, image_url } = req.body;

  const sql = 'UPDATE Product SET product_name = ?, brand = ?, category = ?, price = ?, stock = ?, description = ?, image_url = ? WHERE product_id = ?';
  db.query(sql, [product_name, brand, category || null, price, stock, description || null, image_url || null, req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product updated successfully' });
  });
});

// Delete Product (Admin)
app.delete('/api/products/:id', authenticateToken, isAdmin, (req, res) => {
  const sql = 'DELETE FROM Product WHERE product_id = ?';
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  });
});

// ============================================
// CATEGORY & BRAND ROUTES
// ============================================

// Get All Categories
app.get('/api/categories', (req, res) => {
  const sql = 'SELECT DISTINCT category FROM Product WHERE category IS NOT NULL ORDER BY category';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const categories = results.map(row => row.category);
    res.json(categories);
  });
});

// Get All Brands
app.get('/api/brands', (req, res) => {
  const sql = 'SELECT DISTINCT brand FROM Product ORDER BY brand';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const brands = results.map(row => row.brand);
    res.json(brands);
  });
});

// ============================================
// CART ROUTES
// ============================================

// Get Cart
app.get('/api/cart/:customerId', authenticateToken, (req, res) => {
  const customerId = req.params.customerId;

  // Get or create cart
  const getCartSql = 'SELECT * FROM Cart WHERE customer_id = ?';
  db.query(getCartSql, [customerId], (err, cartResults) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (cartResults.length === 0) {
      // Create new cart
      const createCartSql = 'INSERT INTO Cart (customer_id, added_date, sub_total) VALUES (?, CURDATE(), 0)';
      db.query(createCartSql, [customerId], (err, result) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        return res.json({ cart: { cart_id: result.insertId, customer_id: customerId, sub_total: 0 }, items: [] });
      });
    } else {
      const cart = cartResults[0];

      // Get cart items
      const getItemsSql = `
        SELECT cc.*, p.product_name, p.brand, p.price, p.image_url, p.stock
        FROM Cart_Contains cc
        JOIN Product p ON cc.product_id = p.product_id
        WHERE cc.cart_id = ?
      `;
      db.query(getItemsSql, [cart.cart_id], (err, items) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json({ cart, items });
      });
    }
  });
});

// Add to Cart
app.post('/api/cart/add', authenticateToken, (req, res) => {
  const { customerId, productId, quantity } = req.body;

  // Get or create cart
  db.query('SELECT cart_id FROM Cart WHERE customer_id = ?', [customerId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    let cartId;
    if (results.length === 0) {
      // Create cart
      db.query('INSERT INTO Cart (customer_id, added_date, sub_total) VALUES (?, CURDATE(), 0)', [customerId], (err, result) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        cartId = result.insertId;
        addItemToCart(cartId, productId, quantity, res);
      });
    } else {
      cartId = results[0].cart_id;
      addItemToCart(cartId, productId, quantity, res);
    }
  });
});

function addItemToCart(cartId, productId, quantity, res) {
  // Check if item already exists
  db.query('SELECT * FROM Cart_Contains WHERE cart_id = ? AND product_id = ?', [cartId, productId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length > 0) {
      // Update quantity
      const newQuantity = results[0].quantity + quantity;
      db.query('UPDATE Cart_Contains SET quantity = ? WHERE cart_id = ? AND product_id = ?', [newQuantity, cartId, productId], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        // Update cart subtotal
        updateCartSubtotal(cartId);
        res.json({ message: 'Cart updated successfully', cart_id: cartId });
      });
    } else {
      // Insert new item
      db.query('INSERT INTO Cart_Contains (cart_id, product_id, quantity) VALUES (?, ?, ?)', [cartId, productId, quantity], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        // Update cart subtotal
        updateCartSubtotal(cartId);
        res.json({ message: 'Product added to cart', cart_id: cartId });
      });
    }
  });
}

// Update Cart Item
app.put('/api/cart/update', authenticateToken, (req, res) => {
  const { cartId, productId, quantity } = req.body;

  if (quantity <= 0) {
    return res.status(400).json({ error: 'Quantity must be greater than 0' });
  }

  const sql = 'UPDATE Cart_Contains SET quantity = ? WHERE cart_id = ? AND product_id = ?';
  db.query(sql, [quantity, cartId, productId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Update cart subtotal
    updateCartSubtotal(cartId);
    res.json({ message: 'Cart updated successfully' });
  });
});

// Remove from Cart
app.delete('/api/cart/remove', authenticateToken, (req, res) => {
  const { cartId, productId } = req.body;

  const sql = 'DELETE FROM Cart_Contains WHERE cart_id = ? AND product_id = ?';
  db.query(sql, [cartId, productId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Update cart subtotal
    updateCartSubtotal(cartId);
    res.json({ message: 'Item removed from cart' });
  });
});

// Clear Cart
app.delete('/api/cart/:cartId/clear', authenticateToken, (req, res) => {
  const sql = 'DELETE FROM Cart_Contains WHERE cart_id = ?';
  db.query(sql, [req.params.cartId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    // Update cart subtotal to 0
    db.query('UPDATE Cart SET sub_total = 0 WHERE cart_id = ?', [req.params.cartId]);
    res.json({ message: 'Cart cleared successfully' });
  });
});

// Helper function to update cart subtotal
function updateCartSubtotal(cartId) {
  const sql = `
    UPDATE Cart c
    SET sub_total = (
      SELECT COALESCE(SUM(cc.quantity * p.price), 0)
      FROM Cart_Contains cc
      JOIN Product p ON cc.product_id = p.product_id
      WHERE cc.cart_id = ?
    )
    WHERE c.cart_id = ?
  `;
  db.query(sql, [cartId, cartId], (err) => {
    if (err) console.error('Error updating cart subtotal:', err);
  });
}

// ============================================
// ORDER ROUTES
// ============================================

// Create Order using stored procedure
app.post('/api/orders', authenticateToken, (req, res) => {
  const { customer_id, street, city, state, pincode, total_amount, status, items, paymentMethod } = req.body;

  // Use the place_order stored procedure
  const callProcedure = 'CALL place_order(?, ?, ?, ?, ?, ?, ?, ?)';
  const adminId = 1; // Default admin ID, you can change this logic
  
  db.query(callProcedure, [customer_id, adminId, total_amount, status || 'Pending', street, city, state, pincode], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Get the last inserted order_id
    db.query('SELECT LAST_INSERT_ID() as order_id', (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const orderId = results[0].order_id;

      // Insert order items (this will trigger trg_reduce_stock)
      if (items && items.length > 0) {
        const orderItemsSql = 'INSERT INTO Order_Includes (order_id, product_id, quantity, price) VALUES ?';
        const values = items.map(item => [orderId, item.product_id, item.quantity, item.price]);

        db.query(orderItemsSql, [values], (err) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }

          // Create payment entry
          const paymentSql = 'INSERT INTO Payment (order_id, payment_date, method, amount, status) VALUES (?, CURDATE(), ?, ?, ?)';
          db.query(paymentSql, [orderId, paymentMethod || 'Cash on Delivery', total_amount, 'Completed'], (err, paymentResult) => {
            if (err) {
              console.error('Payment creation error:', err);
            }

            // Create shipment entry
            const trackingNo = 'TRK' + Date.now() + Math.floor(Math.random() * 1000);
            const estimatedDelivery = new Date();
            estimatedDelivery.setDate(estimatedDelivery.getDate() + 7); // 7 days from now
            
            const shipmentSql = 'INSERT INTO Shipment (order_id, dispatch_date, courier, tracking_no, estimated_delivery_date, status) VALUES (?, CURDATE(), ?, ?, ?, ?)';
            db.query(shipmentSql, [orderId, 'BlueDart Express', trackingNo, estimatedDelivery.toISOString().split('T')[0], 'Pending'], (err) => {
              if (err) {
                console.error('Shipment creation error:', err);
              }

              // Clear cart
              db.query('SELECT cart_id FROM Cart WHERE customer_id = ?', [customer_id], (err, cartResults) => {
                if (err) {
                  return res.status(500).json({ error: err.message });
                }
                if (cartResults.length > 0) {
                  db.query('DELETE FROM Cart_Contains WHERE cart_id = ?', [cartResults[0].cart_id], () => {
                    db.query('UPDATE Cart SET sub_total = 0 WHERE cart_id = ?', [cartResults[0].cart_id]);
                    res.status(201).json({ 
                      order_id: orderId, 
                      tracking_no: trackingNo,
                      message: 'Order placed successfully' 
                    });
                  });
                } else {
                  res.status(201).json({ 
                    order_id: orderId, 
                    tracking_no: trackingNo,
                    message: 'Order placed successfully' 
                  });
                }
              });
            });
          });
        });
      } else {
        res.status(400).json({ error: 'Order must contain at least one item' });
      }
    });
  });
});

// Get User Orders
app.get('/api/orders/customer/:customerId', authenticateToken, (req, res) => {
  const sql = `
    SELECT o.*, 
           MAX(s.tracking_no) as tracking_no, 
           MAX(s.courier) as courier, 
           MAX(s.estimated_delivery_date) as estimated_delivery_date, 
           MAX(s.status) as shipment_status,
           MAX(p.payment_id) as payment_id, 
           MAX(p.method) as payment_method, 
           MAX(p.status) as payment_status,
           GROUP_CONCAT(CONCAT(oi.product_id, ':', oi.quantity, ':', oi.price, ':', pr.product_name) SEPARATOR '|') as items
    FROM Orders o
    LEFT JOIN Order_Includes oi ON o.order_id = oi.order_id
    LEFT JOIN Product pr ON oi.product_id = pr.product_id
    LEFT JOIN Shipment s ON o.order_id = s.order_id
    LEFT JOIN Payment p ON o.order_id = p.order_id
    WHERE o.customer_id = ?
    GROUP BY o.order_id, o.customer_id, o.order_date, o.total_amount, o.status, o.street, o.city, o.state, o.pincode
    ORDER BY o.order_date DESC
  `;

  db.query(sql, [req.params.customerId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Parse items and convert numeric fields
    const orders = results.map(order => {
      // Convert total_amount to number
      if (order.total_amount) {
        order.total_amount = parseFloat(order.total_amount);
      }

      if (order.items) {
        const items = order.items.split('|').map(item => {
          const [product_id, quantity, price, product_name] = item.split(':');
          return { 
            product_id: parseInt(product_id), 
            quantity: parseInt(quantity), 
            price: parseFloat(price),
            product_name 
          };
        });
        order.items = items;
      } else {
        order.items = [];
      }
      return order;
    });

    res.json(orders);
  });
});

// Get All Orders (Admin)
app.get('/api/orders', authenticateToken, isAdmin, (req, res) => {
  const sql = `
    SELECT o.*, 
           c.fname, c.lname, c.email,
           s.tracking_no, s.status as shipment_status,
           p.method as payment_method, p.status as payment_status
    FROM Orders o
    JOIN Customer c ON o.customer_id = c.customer_id
    LEFT JOIN Shipment s ON o.order_id = s.order_id
    LEFT JOIN Payment p ON o.order_id = p.order_id
    ORDER BY o.order_date DESC
  `;
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Update Order Status using stored procedure (Admin)
app.put('/api/orders/:orderId/status', authenticateToken, isAdmin, (req, res) => {
  const { status } = req.body;

  // Use the update_order_status stored procedure
  // This will also trigger trg_update_shipment_status
  db.query('CALL update_order_status(?, ?)', [req.params.orderId, status], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Order status updated successfully' });
  });
});

// Cancel Order (Customer)
app.put('/api/orders/:orderId/cancel', authenticateToken, (req, res) => {
  const { orderId } = req.params;

  // First, check if the order exists and belongs to the customer
  const checkOrderSql = 'SELECT * FROM Orders WHERE order_id = ?';
  
  db.query(checkOrderSql, [orderId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const order = results[0];

    // Check if the order belongs to the requesting customer (unless admin)
    if (req.user.role !== 'admin' && order.customer_id !== req.user.customer_id) {
      return res.status(403).json({ error: 'You can only cancel your own orders' });
    }

    // Check if order can be cancelled (only Pending orders can be cancelled)
    if (order.status !== 'Pending') {
      return res.status(400).json({ 
        error: `Cannot cancel order with status: ${order.status}. Only pending orders can be cancelled.` 
      });
    }

    // Update order status to Cancelled
    const updateSql = 'UPDATE Orders SET status = ? WHERE order_id = ?';
    
    db.query(updateSql, ['Cancelled', orderId], (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      // Also update shipment status if exists
      const updateShipmentSql = 'UPDATE Shipment SET status = ? WHERE order_id = ?';
      db.query(updateShipmentSql, ['Cancelled', orderId], (err) => {
        // Ignore if shipment doesn't exist
        if (err) console.log('No shipment to update or error:', err.message);
      });

      res.json({ 
        message: 'Order cancelled successfully',
        order_id: orderId 
      });
    });
  });
});

// ============================================
// CUSTOMER ROUTES
// ============================================

// Get Customer Profile
app.get('/api/customers/:customerId', authenticateToken, (req, res) => {
  const sql = 'SELECT customer_id, fname, lname, email, phone_no, street, city, state, pincode FROM Customer WHERE customer_id = ?';
  db.query(sql, [req.params.customerId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(results[0]);
  });
});

// Update Customer Profile
app.put('/api/customers/:customerId', authenticateToken, (req, res) => {
  const { fname, lname, phone_no, street, city, state, pincode } = req.body;

  const sql = 'UPDATE Customer SET fname = ?, lname = ?, phone_no = ?, street = ?, city = ?, state = ?, pincode = ? WHERE customer_id = ?';
  db.query(sql, [fname, lname, phone_no, street, city, state, pincode, req.params.customerId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Profile updated successfully' });
  });
});

// ============================================
// ADMIN ROUTES
// ============================================

// Get Dashboard Stats
app.get('/api/admin/dashboard', authenticateToken, isAdmin, (req, res) => {
  const stats = {};

  db.query('SELECT COUNT(*) as count FROM Product', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    stats.totalProducts = results[0].count;

    db.query('SELECT COUNT(*) as count FROM Orders', (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      stats.totalOrders = results[0].count;

      db.query('SELECT SUM(total_amount) as total FROM Orders', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        stats.totalRevenue = results[0].total || 0;

        db.query('SELECT COUNT(*) as count FROM Orders WHERE status = "Pending"', (err, results) => {
          if (err) return res.status(500).json({ error: err.message });
          stats.pendingOrders = results[0].count;

          db.query('SELECT COUNT(*) as count FROM Customer', (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            stats.totalCustomers = results[0].count;

            res.json(stats);
          });
        });
      });
    });
  });
});

// Get All Customers (Admin)
app.get('/api/admin/customers', authenticateToken, isAdmin, (req, res) => {
  const sql = 'SELECT customer_id, fname, lname, email, phone_no, street, city, state, pincode FROM Customer ORDER BY customer_id DESC';
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Get Low Stock Products (Admin)
app.get('/api/admin/low-stock', authenticateToken, isAdmin, (req, res) => {
  const threshold = req.query.threshold || 10;
  const sql = 'SELECT * FROM Product WHERE stock <= ? ORDER BY stock ASC';
  db.query(sql, [threshold], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// ============================================
// PAYMENT ROUTES
// ============================================

// Create Payment
app.post('/api/payments', authenticateToken, (req, res) => {
  const { order_id, method, amount, status } = req.body;

  const sql = 'INSERT INTO Payment (order_id, payment_date, method, amount, status) VALUES (?, CURDATE(), ?, ?, ?)';
  db.query(sql, [order_id, method, amount, status || 'Pending'], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ payment_id: result.insertId, message: 'Payment created successfully' });
  });
});

// Get Payment by Order ID
app.get('/api/payments/order/:orderId', authenticateToken, (req, res) => {
  const sql = 'SELECT * FROM Payment WHERE order_id = ?';
  db.query(sql, [req.params.orderId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    res.json(results[0]);
  });
});

// Update Payment Status
app.put('/api/payments/:paymentId/status', authenticateToken, (req, res) => {
  const { status } = req.body;

  const sql = 'UPDATE Payment SET status = ? WHERE payment_id = ?';
  db.query(sql, [status, req.params.paymentId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Payment not found' });
    }
    res.json({ message: 'Payment status updated successfully' });
  });
});

// ============================================
// SHIPMENT ROUTES
// ============================================

// Create Shipment
app.post('/api/shipments', authenticateToken, isAdmin, (req, res) => {
  const { order_id, courier, tracking_no, estimated_delivery_date, status } = req.body;

  const sql = 'INSERT INTO Shipment (order_id, dispatch_date, courier, tracking_no, estimated_delivery_date, status) VALUES (?, CURDATE(), ?, ?, ?, ?)';
  db.query(sql, [order_id, courier, tracking_no, estimated_delivery_date, status || 'Pending'], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ shipment_id: result.insertId, message: 'Shipment created successfully' });
  });
});

// Get Shipment by Order ID
app.get('/api/shipments/order/:orderId', authenticateToken, (req, res) => {
  const sql = 'SELECT * FROM Shipment WHERE order_id = ?';
  db.query(sql, [req.params.orderId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Shipment not found' });
    }
    res.json(results[0]);
  });
});

// Track Shipment by Tracking Number
app.get('/api/shipments/track/:trackingNo', (req, res) => {
  const sql = 'SELECT * FROM Shipment WHERE tracking_no = ?';
  db.query(sql, [req.params.trackingNo], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Shipment not found' });
    }
    res.json(results[0]);
  });
});

// Update Shipment Status (Admin)
app.put('/api/shipments/:shipmentId/status', authenticateToken, isAdmin, (req, res) => {
  const { status } = req.body;

  const sql = 'UPDATE Shipment SET status = ? WHERE shipment_id = ?';
  db.query(sql, [status, req.params.shipmentId], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Shipment not found' });
    }
    res.json({ message: 'Shipment status updated successfully' });
  });
});

// ============================================
// AI RECOMMENDATION ENDPOINTS
// ============================================

// Get personalized recommendations for a customer
app.get('/api/recommendations/personalized/:customerId', authenticateToken, async (req, res) => {
  try {
    const { customerId } = req.params;
    const limit = parseInt(req.query.limit) || 10;
    
    const recommendations = await recommendationEngine.getPersonalizedRecommendations(
      parseInt(customerId),
      limit
    );
    
    res.json({
      type: 'personalized',
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    console.error('Personalized recommendations error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get similar products (content-based)
app.get('/api/recommendations/similar/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const limit = parseInt(req.query.limit) || 5;
    
    const recommendations = await recommendationEngine.getContentBasedRecommendations(
      parseInt(productId),
      limit
    );
    
    res.json({
      type: 'similar_products',
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    console.error('Similar products error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get trending products
app.get('/api/recommendations/trending', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const days = parseInt(req.query.days) || 30;
    
    const recommendations = await recommendationEngine.getTrendingProducts(limit, days);
    
    res.json({
      type: 'trending',
      period: `last_${days}_days`,
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    console.error('Trending products error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get frequently bought together
app.get('/api/recommendations/bought-together/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const limit = parseInt(req.query.limit) || 5;
    
    const recommendations = await recommendationEngine.getFrequentlyBoughtTogether(
      parseInt(productId),
      limit
    );
    
    res.json({
      type: 'frequently_bought_together',
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    console.error('Frequently bought together error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Smart AI-powered search
app.get('/api/recommendations/smart-search', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query required' });
    }
    
    const limit = parseInt(req.query.limit) || 20;
    const results = await recommendationEngine.smartSearch(q, limit);
    
    res.json({
      type: 'smart_search',
      query: q,
      count: results.length,
      results
    });
  } catch (error) {
    console.error('Smart search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get collaborative filtering recommendations
app.get('/api/recommendations/collaborative/:customerId', authenticateToken, async (req, res) => {
  try {
    const { customerId } = req.params;
    const limit = parseInt(req.query.limit) || 5;
    
    const recommendations = await recommendationEngine.getCollaborativeRecommendations(
      parseInt(customerId),
      limit
    );
    
    res.json({
      type: 'collaborative_filtering',
      count: recommendations.length,
      recommendations
    });
  } catch (error) {
    console.error('Collaborative recommendations error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// USER INTERACTION TRACKING
// ============================================

// Track product view
app.post('/api/interactions/view', async (req, res) => {
  try {
    const { customerId, productId, sessionId } = req.body;
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    await recommendationEngine.trackInteraction(
      customerId || null,
      parseInt(productId),
      'view',
      sessionId
    );
    
    res.json({ success: true, message: 'View tracked successfully' });
  } catch (error) {
    console.error('Track view error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Track cart addition
app.post('/api/interactions/cart-add', async (req, res) => {
  try {
    const { customerId, productId, sessionId } = req.body;
    
    if (!customerId || !productId) {
      return res.status(400).json({ error: 'Customer ID and Product ID are required' });
    }

    await recommendationEngine.trackInteraction(
      parseInt(customerId),
      parseInt(productId),
      'cart_add',
      sessionId
    );
    
    res.json({ success: true, message: 'Cart add tracked successfully' });
  } catch (error) {
    console.error('Track cart add error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Track search
app.post('/api/interactions/search', async (req, res) => {
  try {
    const { customerId, productId, searchTerm, sessionId } = req.body;
    
    if (!productId) {
      return res.status(400).json({ error: 'Product ID is required' });
    }

    await recommendationEngine.trackInteraction(
      customerId || null,
      parseInt(productId),
      'search',
      sessionId
    );
    
    res.json({ success: true, message: 'Search interaction tracked successfully' });
  } catch (error) {
    console.error('Track search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// START SERVER
// ============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`
  🚀 Server is running!
  
  📡 Backend API: http://localhost:${PORT}
  🔗 Frontend: http://localhost:3000
  
  ✅ Ready to accept requests!
  `);
});
