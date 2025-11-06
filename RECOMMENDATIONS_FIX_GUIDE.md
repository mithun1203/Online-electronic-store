# 🔧 TROUBLESHOOTING: Recommendations Not Updating

## Issue
Recommendations are not changing after viewing products or adding to cart.

---

## ✅ STEP-BY-STEP FIX

### **Step 1: Create the Database Table** ⚠️ MUST DO THIS FIRST!

1. **Open MySQL Workbench**
2. **Connect to your DBMS database**
3. **Open a new SQL tab** (Ctrl+T)
4. **Copy and paste this ENTIRE script**:

```sql
USE DBMS;

-- Drop the table if it exists (to ensure clean setup)
DROP TABLE IF EXISTS User_Interactions;
DROP TRIGGER IF EXISTS trg_log_purchase_interaction;

-- Create User_Interactions table
CREATE TABLE User_Interactions (
    interaction_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    product_id INT NOT NULL,
    interaction_type ENUM('view', 'cart_add', 'search', 'purchase') NOT NULL,
    interaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    session_id VARCHAR(100),
    FOREIGN KEY (customer_id) REFERENCES Customer(customer_id) ON DELETE SET NULL,
    FOREIGN KEY (product_id) REFERENCES Product(product_id) ON DELETE CASCADE,
    INDEX idx_customer_date (customer_id, interaction_date),
    INDEX idx_product_type (product_id, interaction_type),
    INDEX idx_interaction_date (interaction_date),
    INDEX idx_customer_product (customer_id, product_id)
);

-- Create trigger to auto-log purchases
DELIMITER $$
CREATE TRIGGER trg_log_purchase_interaction
AFTER INSERT ON Order_Includes
FOR EACH ROW
BEGIN
    DECLARE v_customer_id INT;
    SELECT customer_id INTO v_customer_id FROM Orders WHERE order_id = NEW.order_id;
    INSERT INTO User_Interactions (customer_id, product_id, interaction_type)
    VALUES (v_customer_id, NEW.product_id, 'purchase');
END $$
DELIMITER ;

-- Verify table was created
SELECT 'Table created successfully!' as Status;
DESCRIBE User_Interactions;
```

5. **Click the lightning bolt ⚡** or press **Ctrl+Shift+Enter**
6. **Verify you see**: "Table created successfully!"

---

### **Step 2: Restart the Node.js Server**

1. **Stop the server** if running (Ctrl+C in the terminal)
2. **Start it again**:
```powershell
npm start
```

3. **Wait for**: `✅ MySQL Connected Successfully!` and `🤖 AI Recommendation Engine Initialized!`

---

### **Step 3: Test the Tracking**

1. **Open your browser** and go to `http://localhost:5173` (or your port)
2. **Open Browser Console** (Press F12, go to Console tab)
3. **Click on any product** to view details
4. **You should see in console**:
   ```
   ✅ Product view tracked
   ```
5. **Add product to cart**
6. **You should see**:
   ```
   ✅ Cart addition tracked
   ```

---

### **Step 4: Verify Data in Database**

**Run this in MySQL Workbench**:

```sql
USE DBMS;

-- Check if interactions are being recorded
SELECT * FROM User_Interactions ORDER BY interaction_date DESC LIMIT 10;

-- Count interactions by type
SELECT interaction_type, COUNT(*) as count 
FROM User_Interactions 
GROUP BY interaction_type;
```

**You should see rows for 'view' and 'cart_add'!**

---

### **Step 5: Force Refresh Recommendations**

After viewing/adding products:

1. **Navigate to Home page** (`/`)
2. **Scroll to "Recommended For You" section**
3. **Recommendations should now reflect your browsing!**

If not updating immediately:
- **Refresh the page** (F5)
- **Clear browser cache** (Ctrl+Shift+Delete)
- **Try in incognito mode** (Ctrl+Shift+N)

---

## 🐛 Still Not Working? Debug Steps

### Check 1: Is the table there?
```sql
SHOW TABLES LIKE 'User_Interactions';
```
**Should return**: 1 row

### Check 2: Are API calls working?
**In browser console (F12), check Network tab**:
- Filter by "interactions"
- View a product
- You should see `POST /api/interactions/view` with Status 200

### Check 3: Are there errors?
**Check browser console (F12)**:
- Look for red errors
- Common issues:
  - "Network Error" → Server not running
  - "404 Not Found" → Table doesn't exist
  - "500 Server Error" → Check server terminal for errors

### Check 4: Is user logged in?
- Personalized recommendations **require login**
- If not logged in, you'll only see trending products
- **Log in first**, then browse products

---

## 📊 Expected Behavior After Fix

| Action | Result |
|--------|--------|
| View product | Logged to DB as 'view' |
| Add to cart | Logged to DB as 'cart_add' |
| Complete order | Logged to DB as 'purchase' |
| Go to Home page | "Recommended For You" shows items based on your views/cart |
| Browse laptops | More laptop recommendations appear |
| Browse phones | More phone recommendations appear |

---

## 🎯 Quick Test Script

**Run this after setup to test everything**:

1. **Login to your account**
2. **View 3-4 products in "Laptops" category**
3. **Add 1-2 to cart**
4. **Go to MySQL Workbench and run**:
```sql
SELECT p.product_name, ui.interaction_type, ui.interaction_date
FROM User_Interactions ui
JOIN Product p ON ui.product_id = p.product_id
WHERE ui.customer_id = YOUR_CUSTOMER_ID
ORDER BY ui.interaction_date DESC;
```
5. **Go to Home page** - You should see laptop recommendations!

---

## 💡 Pro Tips

1. **Recommendations weight**:
   - Purchase = 5 points (highest)
   - Cart Add = 3 points
   - View = 1 point

2. **Time window**: Last 30 days of activity

3. **Cache**: Recommendations may take 1-2 seconds to update after interaction

4. **Anonymous users**: Views are tracked but won't show personalized recommendations (need login)

---

## 🆘 Common Errors & Solutions

### Error: "Table 'DBMS.User_Interactions' doesn't exist"
**Solution**: You didn't run Step 1. Go to MySQL Workbench and create the table.

### Error: "Cannot POST /api/interactions/view"
**Solution**: Server wasn't restarted. Stop (Ctrl+C) and restart (`npm start`).

### Error: "Network Error" in browser
**Solution**: Backend server is not running. Run `npm start`.

### Recommendations still showing same products
**Solution**: 
1. Clear browser cache
2. Refresh page (F5)
3. Check if you're logged in
4. Verify data exists in `User_Interactions` table

---

## ✅ Success Checklist

- [ ] Ran SQL script in MySQL Workbench
- [ ] Saw "Table created successfully!" message
- [ ] Restarted Node.js server
- [ ] Logged into the website
- [ ] Viewed products - saw "✅ Product view tracked" in console
- [ ] Added to cart - saw "✅ Cart addition tracked" in console
- [ ] Verified data in `User_Interactions` table
- [ ] Recommendations on Home page reflect my browsing

---

**If all checkboxes are checked and it's still not working, share:**
1. Screenshot of MySQL table structure (`DESCRIBE User_Interactions;`)
2. Screenshot of browser console errors (F12)
3. Screenshot of server terminal output
