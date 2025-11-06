# User Interactions & Real-Time Recommendations Setup

## Problem
The recommendations were not changing after viewing products or adding items to cart because the system only tracked **completed purchases**, not browsing behavior.

## Solution
Implemented a **User Interactions Tracking System** that records:
- ✅ Product views
- ✅ Cart additions  
- ✅ Searches
- ✅ Purchases (automatic)

This enables **real-time personalized recommendations** that update as users browse!

---

## 📋 Setup Instructions

### Step 1: Add User Interactions Table to Database

Run the SQL file to create the tracking table:

```sql
-- Open MySQL and run:
source add_user_interactions.sql;

-- OR manually run the commands in your MySQL client
```

This creates:
- `User_Interactions` table to store all user activities
- Indexes for fast queries
- Automatic trigger to log purchases

### Step 2: Restart Your Server

The backend has been updated with:
- ✅ New API endpoints for tracking interactions
- ✅ Enhanced recommendation engine using interaction data
- ✅ Helper functions for interaction tracking

```powershell
# Stop the server (Ctrl+C) and restart:
npm start
```

---

## 🎯 How It Works Now

### Before (Old System):
```
User Views Product → Nothing tracked
User Adds to Cart → Nothing tracked
User Completes Order → Only THEN recommendations update
```

### After (New System):
```
User Views Product → Tracked immediately → Recommendations update
User Adds to Cart → Tracked immediately → Recommendations update
User Searches → Tracked immediately → Recommendations update
User Completes Order → Tracked automatically → Recommendations update
```

---

## 🔍 What Changed?

### 1. **Database** (`add_user_interactions.sql`)
- New table to track all user interactions with products
- Weighted scoring: Purchase (5 points) > Cart (3 points) > View (1 point)

### 2. **Backend** (`recommendationEngine.js` & `server.js`)
- New function: `trackInteraction()` - Records user actions
- New function: `getUserInteractionHistory()` - Gets browsing history
- New function: `getUserPreferencesFromInteractions()` - Analyzes behavior
- Updated: `getPersonalizedRecommendations()` - Uses interaction data
- New endpoints:
  - `POST /api/interactions/view` - Track product views
  - `POST /api/interactions/cart-add` - Track cart additions
  - `POST /api/interactions/search` - Track searches

### 3. **Frontend** (`src/pages/ProductDetails.jsx`)
- Automatically tracks when user views a product
- Tracks when user adds product to cart
- Session tracking for anonymous users

---

## 🧪 Test It Out

1. **View several products** in a category (e.g., laptops)
2. **Refresh the home page** - recommendations should show similar products
3. **Add items to cart**
4. **Check recommendations again** - they should be more personalized
5. **View products from different categories** - recommendations adapt

---

## 🎨 Recommendation Types

| Type | How It Works | Updates When |
|------|-------------|--------------|
| **Personalized** | Based on YOUR views, cart adds & purchases | Real-time ✅ |
| **Trending** | What EVERYONE is buying recently | Daily |
| **Similar** | Products in same category/brand | Static |
| **Bought Together** | Products purchased together | After orders |

---

## 📊 Interaction Weight System

```
Purchase = 5 points (strongest signal)
Cart Add = 3 points (strong interest)
View = 1 point (mild interest)
```

The more you interact, the better the recommendations!

---

## 🔧 Troubleshooting

### Recommendations not updating?
1. Check if `User_Interactions` table exists:
   ```sql
   SHOW TABLES LIKE 'User_Interactions';
   ```

2. Check if interactions are being tracked:
   ```sql
   SELECT * FROM User_Interactions ORDER BY interaction_date DESC LIMIT 10;
   ```

3. Check browser console for tracking errors (F12)

### Database error?
- Make sure you ran `add_user_interactions.sql`
- Restart the server after adding the table

---

## 📈 Benefits

✅ **Real-time personalization** - Recommendations update as you browse
✅ **Better accuracy** - Uses multiple signals (views, cart, purchases)
✅ **Works for new users** - Tracks views even before purchase
✅ **Privacy-friendly** - Anonymous tracking via session ID
✅ **Performance optimized** - 30-day rolling window keeps data fresh

---

## 🚀 Next Steps

Now your e-commerce platform has a **true AI-powered recommendation engine** that learns from user behavior in real-time!

Test it by browsing different products and watching the recommendations adapt to your interests. 🎉
