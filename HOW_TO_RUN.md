# 🚀 HOW TO RUN - Simple Step-by-Step Guide

Follow these steps exactly to get your Electronics Store running!

---

## 📋 STEP 1: Setup MySQL Database (5 minutes)

### Method A: Using MySQL Workbench (Recommended) ✅

1. **Open MySQL Workbench**
2. **Connect to your MySQL server** (click on your local connection)
3. **Open the SQL file:**
   - Click: `File` → `Open SQL Script`
   - Navigate to: `COMPLETE_DATABASE_SETUP.sql`
   - Click `Open`
4. **Run the script:**
   - Click the **⚡ Lightning bolt icon** (Execute)
   - Wait for it to finish (you'll see "DATABASE SETUP COMPLETE!" message)
5. **Verify:**
   - You should see green checkmarks
   - Look for "25 products inserted" message

### Method B: Using MySQL Command Line

```bash
# Open PowerShell and run:
mysql -u root -p

# Enter your MySQL password when prompted
# Then paste this command:
source "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2\COMPLETE_DATABASE_SETUP.sql"

# Wait for completion
```

### Method C: Copy-Paste Method

1. Open `COMPLETE_DATABASE_SETUP.sql` in Notepad
2. Copy ALL the content (Ctrl+A, Ctrl+C)
3. Open MySQL Workbench
4. Paste in the query window (Ctrl+V)
5. Click Execute ⚡
6. Wait for completion

---

## 🔧 STEP 2: Create Environment File (1 minute)

### Open PowerShell in your project folder:

```powershell
# Navigate to project folder
cd "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2"

# Create .env file
New-Item -Path . -Name ".env" -ItemType "file" -Force

# Open it in notepad
notepad .env
```

### Paste this in the .env file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=YOUR_MYSQL_PASSWORD_HERE
DB_NAME=DBMS
PORT=5000
JWT_SECRET=electronics-store-secret-key-2025
NODE_ENV=development
```

**⚠️ IMPORTANT:** Replace `YOUR_MYSQL_PASSWORD_HERE` with your actual MySQL password!

Example:
```env
DB_PASSWORD=Narayan1807@
```

**Save and close** the file (Ctrl+S, then close Notepad)

---

## 📦 STEP 3: Install Dependencies (2 minutes)

### In PowerShell (same folder):

```powershell
npm install
```

**Wait for it to complete.** You'll see a progress bar and "added X packages" when done.

---

## ▶️ STEP 4: Start the Backend Server

### Open PowerShell Terminal 1:

```powershell
cd "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2"

node server.js
```

### You should see:

```
✅ MySQL Connected Successfully!
🚀 Server is running!

📡 Backend API: http://localhost:5000
🔗 Frontend: http://localhost:3000

✅ Ready to accept requests!
```

**✅ If you see this, backend is working! Keep this terminal open.**

**❌ If you see "Database connection failed":**
- Check your MySQL password in `.env` file
- Make sure MySQL is running
- Verify database DBMS exists

---

## ▶️ STEP 5: Start the Frontend

### Open PowerShell Terminal 2 (NEW TERMINAL):

```powershell
cd "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2"

npm run dev
```

### You should see:

```
VITE v5.0.8  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
➜  press h + enter to show help
```

**✅ Frontend is running!**

---

## 🌐 STEP 6: Open the Application

### Open your web browser and go to:

```
http://localhost:3000
```

### You should see:
- Electronics Store homepage
- 25 products displayed
- Navbar with Login/Signup
- Product images and prices

---

## 🔑 STEP 7: Test Login

### Admin Login:
1. Click **"Login"** button
2. Enter:
   - **Email:** `admin@gmail.com`
   - **Password:** `admin`
3. Click **"Login"**
4. You should see the admin dashboard!

### Customer Signup:
1. Click **"Sign Up"** button
2. Fill in your details
3. Create your account
4. Start shopping!

---

## ✅ QUICK CHECKLIST

- [ ] MySQL database DBMS created (Step 1)
- [ ] 25 products in database (Step 1)
- [ ] .env file created with MySQL password (Step 2)
- [ ] npm install completed (Step 3)
- [ ] Backend running on port 5000 (Step 4)
- [ ] Frontend running on port 3000 (Step 5)
- [ ] Can open http://localhost:3000 (Step 6)
- [ ] Can login with admin@gmail.com (Step 7)

---

## 🐛 TROUBLESHOOTING

### Problem: "Database connection failed"

**Solution:**
```powershell
# Check MySQL is running
Get-Service MySQL*

# If not running, start it:
Start-Service MySQL80

# Then restart your backend:
# Press Ctrl+C in Terminal 1
# Run: node server.js
```

### Problem: "Port 5000 already in use"

**Solution:**
```powershell
# Find what's using port 5000
netstat -ano | findstr :5000

# Kill the process (replace 1234 with actual PID)
Stop-Process -Id 1234 -Force

# Or change port in .env:
PORT=5001
```

### Problem: "npm install" fails

**Solution:**
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json

# Try again
npm install
```

### Problem: Products don't show images

**Solution:**
- Images use external URLs, they should work
- Check your internet connection
- Try refreshing the page (Ctrl+F5)

### Problem: Can't login with admin

**Solution:**
- Make sure you ran COMPLETE_DATABASE_SETUP.sql
- Check if admin exists:
  ```sql
  USE DBMS;
  SELECT * FROM Admin;
  ```
- Password must be exactly: `admin` (lowercase)

---

## 📹 VISUAL GUIDE

### Terminal Layout:

```
┌─────────────────────────────────────┐
│  Terminal 1: Backend Server         │
│  Command: node server.js            │
│  Keep this running!                 │
│  Shows: ✅ MySQL Connected          │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  Terminal 2: Frontend Server        │
│  Command: npm run dev               │
│  Keep this running!                 │
│  Shows: Local: http://localhost:3000│
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  Browser                            │
│  URL: http://localhost:3000         │
│  Your app runs here!                │
└─────────────────────────────────────┘
```

---

## 🎯 NEXT STEPS

Once everything is running:

1. **Browse Products** - See all 25 electronics
2. **Test Search** - Search for "iPhone"
3. **Filter Categories** - Click "Smartphones", "Laptops", etc.
4. **Create Account** - Sign up as a customer
5. **Add to Cart** - Add products to your cart
6. **Place Order** - Complete checkout process
7. **Admin Dashboard** - Login as admin and manage products

---

## 📚 NEED MORE HELP?

- **Complete Setup Guide:** Read `README_COMPLETE.md`
- **API Documentation:** Read `API_DOCUMENTATION.md`
- **Quick Start:** Read `QUICKSTART.md`
- **Testing:** Read `TESTING_GUIDE.md`

---

## 🎉 SUCCESS!

If you can see products on http://localhost:3000, **YOU'RE DONE!**

### What You Have Now:
✅ Fully functional e-commerce website  
✅ 25 products ready to browse  
✅ Shopping cart system  
✅ Order management  
✅ Admin dashboard  
✅ Complete database with triggers and procedures  

**Start shopping! 🛒**

---

## ⏰ TIME ESTIMATE

- **Step 1:** 5 minutes (database setup)
- **Step 2:** 1 minute (create .env)
- **Step 3:** 2 minutes (npm install)
- **Step 4:** 1 minute (start backend)
- **Step 5:** 1 minute (start frontend)
- **Step 6:** 30 seconds (open browser)
- **Step 7:** 30 seconds (test login)

**TOTAL: About 10-11 minutes!**

---

## 💡 PRO TIP

Save these commands in a text file for easy access:

**start-backend.txt:**
```
cd "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2"
node server.js
```

**start-frontend.txt:**
```
cd "c:\Users\naikm\OneDrive\Desktop\dbms mini project2\dbms mini project 2"
npm run dev
```

Then just copy-paste when you need to start the servers!

---

**Good luck! 🚀**
