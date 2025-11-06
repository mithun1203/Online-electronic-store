# 🔧 COMPLETE SYSTEM RESTORATION GUIDE

## Current Status
- ✅ Backend server running on port 5000
- ✅ Frontend server running on port 3002
- ❌ Products not showing
- ❌ Admin dashboard blank
- ❓ Database status unknown

---

## 🎯 STEP-BY-STEP FIX (Follow in Order!)

### STEP 1: Verify Database Has Data (CRITICAL!)

1. **Open MySQL Workbench**
2. **Connect to your database** (user: root, password: 123890)
3. **Run the file `VERIFY_DATABASE.sql`** (just created)
4. **Check the results:**
   - Should show 10 tables
   - Should show 25 products
   - Should show 1 admin account
   - Should show 3 triggers, 2 procedures, 2 functions

**If any of these fail or show 0:**
- Open and run `COMPLETE_DATABASE_SETUP.sql` in MySQL Workbench
- Wait for all queries to complete
- Run `VERIFY_DATABASE.sql` again

---

### STEP 2: Test Backend API Directly

1. **Open your web browser**
2. **Go to:** `http://localhost:5000/api/products`
3. **Expected result:** JSON array with 25 products

**If you see an error or empty array:**
- The backend can't connect to database
- Check server.js database password is `123890`
- Restart backend server

**If you see "Cannot GET":**
- Backend server not running
- Run `node server.js` in terminal

---

### STEP 3: Check Browser Console (CRITICAL!)

1. **Open your application in browser:** `http://localhost:3002`
2. **Press F12** to open Developer Tools
3. **Go to Console tab**
4. **Look for errors** (red text)
5. **Take a screenshot or copy the errors**

**Common errors and fixes:**
- **Network Error / CORS Error:** Backend not running or wrong URL
- **401 Unauthorized:** Login issue, try logging in again
- **404 Not Found:** API endpoint wrong
- **500 Internal Server Error:** Backend database issue

---

### STEP 4: Check Network Tab

1. **With F12 open, go to Network tab**
2. **Refresh the page (Ctrl+R)**
3. **Look for API calls to `http://localhost:5000`**
4. **Click on `/api/products` call**
5. **Check Response tab**

**What to look for:**
- ✅ Status 200: API working, check what data returned
- ❌ Status 401: Login/authentication issue
- ❌ Status 500: Backend error
- ❌ Failed/CORS: Backend not accessible

---

### STEP 5: Test Admin Login

1. **Go to login page:** `http://localhost:3002/login`
2. **Enter credentials:**
   - Email: `admin@gmail.com`
   - Password: `010101`
3. **Click Login**

**Expected behavior:**
- Should redirect to `/admin/dashboard`
- Should show admin panel with products/orders

**If login fails:**
- Check console for errors (F12)
- Verify admin account exists (run VERIFY_DATABASE.sql)
- Password might be wrong - check database

---

### STEP 6: Test Regular User Flow

1. **Go to:** `http://localhost:3002`
2. **Should see 25 products on home page**
3. **Click on any product**
4. **Should see product details page**

**If products don't show:**
- Backend not returning data
- API call failing
- Check console errors

---

## 🚨 QUICK FIXES FOR COMMON PROBLEMS

### Problem: "Cannot connect to MySQL"
**Fix:**
1. Open `server.js`
2. Check line 20-29 (database config)
3. Verify password is `123890`
4. Restart backend server

### Problem: "Products array is empty"
**Fix:**
1. Run `COMPLETE_DATABASE_SETUP.sql` in MySQL Workbench
2. Verify with `VERIFY_DATABASE.sql`
3. Restart backend server

### Problem: "Admin dashboard blank"
**Fix:**
1. Check browser console (F12)
2. Look for API call to `/api/orders`
3. Verify admin logged in (check localStorage for token)
4. Try logout and login again with admin@gmail.com / 010101

### Problem: "CORS Error"
**Fix:**
1. Check backend server.js has CORS enabled for port 3002
2. Restart backend server
3. Clear browser cache (Ctrl+Shift+Delete)

### Problem: "404 Not Found on API calls"
**Fix:**
1. Check frontend is calling `http://localhost:5000/api/...`
2. Check backend server is running on port 5000
3. Verify API endpoints exist in server.js

---

## 📋 VERIFICATION CHECKLIST

After fixing, verify everything works:

- [ ] MySQL Workbench shows 25 products in Product table
- [ ] Browser can access `http://localhost:5000/api/products` and see JSON
- [ ] Home page shows all 25 products
- [ ] Can click on product and see details
- [ ] Admin login works with admin@gmail.com / 010101
- [ ] Admin dashboard shows products and orders
- [ ] Can add product to cart
- [ ] Cart shows correct items
- [ ] Can place an order (test with real customer account)

---

## 🆘 IF NOTHING WORKS

**Complete Clean Restart:**

1. **Stop both servers** (Ctrl+C in terminals)

2. **Reset Database:**
   - Open MySQL Workbench
   - Run: `DROP DATABASE DBMS;`
   - Run: `COMPLETE_DATABASE_SETUP.sql`
   - Verify: Run `VERIFY_DATABASE.sql`

3. **Restart Backend:**
   ```powershell
   node server.js
   ```
   - Wait for "MySQL Connected Successfully!" message
   - Keep this terminal open

4. **Restart Frontend:**
   ```powershell
   npm run dev
   ```
   - Wait for "Local: http://localhost:3002" message
   - Keep this terminal open

5. **Clear Browser Cache:**
   - Press Ctrl+Shift+Delete
   - Clear "Cached images and files"
   - Clear "Cookies and site data"

6. **Test in Incognito/Private Window:**
   - Open new incognito window
   - Go to `http://localhost:3002`
   - Try accessing the site fresh

---

## 📞 WHAT TO REPORT IF STILL BROKEN

If after ALL steps above it still doesn't work, provide:

1. **Screenshot of MySQL Workbench showing:**
   - Result of: `SELECT COUNT(*) FROM Product;`
   - Result of: `SELECT * FROM Admin;`

2. **Screenshot of browser showing:**
   - F12 Console tab errors (red text)
   - F12 Network tab showing `/api/products` call response

3. **Text output from backend terminal:**
   - Copy the messages when you run `node server.js`

4. **Tell me:**
   - What page are you on when it fails?
   - What button did you click?
   - What do you see (blank page, error message, etc.)?

---

## 🎯 MOST LIKELY ISSUES

Based on "EVERYTHING IS GONE", the issue is probably:

1. **Database has no data** - Run COMPLETE_DATABASE_SETUP.sql
2. **Backend can't connect to database** - Check password in server.js
3. **Frontend calling wrong API URL** - Already verified it's correct
4. **Browser cached old broken version** - Clear cache and use incognito

**Start with STEP 1** - Verify the database actually has the 25 products!

