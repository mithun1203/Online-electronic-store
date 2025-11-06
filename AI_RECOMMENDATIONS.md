# 🤖 AI Recommendation System

## Overview
The AI Recommendation System uses advanced algorithms to provide personalized product recommendations to users based on their behavior, purchase history, and product similarities.

## Features Implemented

### 1. **Personalized Recommendations** 🎯
- **Endpoint**: `GET /api/recommendations/personalized/:customerId`
- **Location**: Home page (for logged-in users)
- **Algorithm**: Combines user's purchase history, browsing patterns, and preferences
- **Scoring Factors**:
  - Previous purchase category (50 points)
  - Previous purchase brand (30 points)
  - Price range preference (20 points)
  - Purchase recency (decay over time)

### 2. **Collaborative Filtering** 👥
- **Endpoint**: `GET /api/recommendations/collaborative/:customerId`
- **Algorithm**: "Customers who bought X also bought Y"
- **How it works**:
  1. Finds users with similar purchase history
  2. Identifies products they bought that the current user hasn't
  3. Scores based on similarity strength and popularity
- **Scoring**: Co-purchase frequency + popularity score

### 3. **Content-Based Recommendations** 🔍
- **Endpoint**: `GET /api/recommendations/similar/:productId`
- **Location**: Product Details page ("Similar Products")
- **Algorithm**: Finds products similar to current product
- **Matching Criteria**:
  - Same category (100 points)
  - Same brand (50 points)
  - Similar price range (up to 30 points)
  - Recent popularity (up to 20 points)

### 4. **Trending Products** 🔥
- **Endpoint**: `GET /api/recommendations/trending`
- **Location**: Home page
- **Algorithm**: Identifies hot products based on recent activity
- **Scoring Factors**:
  - Order count (last 30 days)
  - Revenue generated
  - Stock availability
  - Recency (more recent = higher score)

### 5. **Frequently Bought Together** 🛒
- **Endpoint**: `GET /api/recommendations/bought-together/:productId`
- **Location**: Product Details page
- **Algorithm**: Identifies products commonly purchased together
- **How it works**:
  1. Finds orders containing the current product
  2. Identifies other products in those orders
  3. Calculates co-purchase frequency
- **Scoring**: Purchase frequency + individual popularity

### 6. **Smart Search** 🔎
- **Endpoint**: `GET /api/recommendations/smart-search?q=searchTerm`
- **Algorithm**: Enhanced search with relevance scoring
- **Search Targets**:
  - Product name (highest priority)
  - Brand name
  - Category
  - Description
  - Specifications
- **Scoring System**:
  - Name exact match: 100 points
  - Name partial match: 50 points
  - Brand match: 30 points
  - Category match: 20 points
  - Description/specs match: 10 points
  - Plus: popularity and stock bonus

## Implementation Details

### Backend (server.js + recommendationEngine.js)

#### RecommendationEngine Class
```javascript
class RecommendationEngine {
  constructor(db) {
    this.db = db;
  }

  // 6 main methods implementing different recommendation strategies
  async getPersonalizedRecommendations(customerId, limit)
  async getCollaborativeRecommendations(customerId, limit)
  async getContentBasedRecommendations(productId, limit)
  async getTrendingProducts(limit, days)
  async getFrequentlyBoughtTogether(productId, limit)
  async smartSearch(query, limit)
}
```

#### API Endpoints
All endpoints return a consistent JSON structure:
```json
{
  "type": "recommendation_type",
  "count": 5,
  "recommendations": [
    {
      "product_id": 1,
      "product_name": "iPhone 15 Pro",
      "brand": "Apple",
      "price": 129900,
      "stock": 50,
      "image_url": "...",
      "score": 150.5,
      "reason": "Based on your preferences"
    }
  ]
}
```

### Frontend Components

#### RecommendationSection Component
- **File**: `src/components/RecommendationSection.jsx`
- **Props**:
  - `type`: Type of recommendation
  - `title`: Display title
  - `userId`: Customer ID (for personalized/collaborative)
  - `productId`: Product ID (for similar/bought-together)
  - `searchQuery`: Search term (for smart search)
  - `limit`: Number of recommendations to display
- **Features**:
  - Automatic loading states
  - Error handling (fails silently)
  - Responsive grid layout
  - Emoji indicators for recommendation type

#### Integration Points

**Home Page (`src/pages/Home.jsx`)**:
- Personalized recommendations (logged-in users only)
- Trending products section

**Product Details Page (`src/pages/ProductDetails.jsx`)**:
- Similar products section
- Frequently bought together section

## Usage Examples

### Get Personalized Recommendations
```javascript
// Frontend usage
import api from '../services/api';

const recommendations = await api.get(
  `/recommendations/personalized/${userId}?limit=6`
);
```

### Display Recommendations Component
```jsx
<RecommendationSection
  type="personalized"
  title="Recommended For You"
  userId={user.customer_id}
  limit={6}
/>
```

## Database Requirements

The recommendation engine uses these tables:
- `Products` - Product catalog
- `Orders` - Order history
- `Order_Items` - Order details
- `Customers` - User information

**Key Indexes for Performance**:
- `Products(category, brand, price)`
- `Order_Items(product_id, order_id)`
- `Orders(customer_id, order_date)`

## Performance Considerations

1. **Query Optimization**:
   - All queries use proper indexes
   - Results are limited to prevent excessive data transfer
   - Complex calculations done in SQL for efficiency

2. **Caching Opportunities**:
   - Trending products (can cache for 1 hour)
   - Similar products (can cache for 24 hours)
   - Collaborative filtering (can cache for 4 hours)

3. **Scalability**:
   - Recommendation calculations are done on-demand
   - Can be moved to background jobs for better performance
   - Consider Redis caching for production

## Testing the Features

### 1. Test Personalized Recommendations
```bash
# Login as a customer who has made purchases
# Check Home page for "Recommended For You" section
```

### 2. Test Similar Products
```bash
# Visit any product details page
# Scroll down to see "Similar Products You Might Like"
```

### 3. Test Trending Products
```bash
# Visit Home page
# Check "🔥 Trending Now" section
```

### 4. Test Frequently Bought Together
```bash
# Visit product details page
# Scroll to "Frequently Bought Together" section
```

### 5. Test Smart Search
```bash
# Use the search bar on Home page
# Search queries use smart AI-powered search automatically
```

## Configuration

### Adjust Recommendation Limits
Edit the `limit` parameter in component usage:
```jsx
<RecommendationSection
  type="trending"
  title="Trending Now"
  limit={12}  // Change this value
/>
```

### Adjust Trending Period
Modify the `days` parameter:
```javascript
// In RecommendationSection.jsx
const days = parseInt(req.query.days) || 30; // Change default
```

## Future Enhancements

### Potential Improvements:
1. **Machine Learning Integration**:
   - TensorFlow.js for client-side predictions
   - Python ML models via API

2. **Real-time Recommendations**:
   - WebSocket integration for live updates
   - Session-based tracking

3. **A/B Testing**:
   - Compare recommendation algorithms
   - Track conversion rates

4. **User Feedback**:
   - Like/dislike buttons on recommendations
   - Improve algorithms based on feedback

5. **Advanced Scoring**:
   - Time-decay factors
   - Seasonal trends
   - Geographic preferences

## Monitoring & Analytics

### Key Metrics to Track:
- Recommendation click-through rate
- Conversion rate from recommendations
- Average order value from recommended products
- User engagement with different recommendation types

### Logging
All recommendation endpoints log:
- User ID
- Recommendation type
- Products returned
- Response time

## Troubleshooting

### No Recommendations Showing
1. Check if user has purchase history (for personalized)
2. Verify products exist in database
3. Check browser console for API errors
4. Verify authentication token (for protected endpoints)

### Slow Performance
1. Check database indexes
2. Reduce limit parameter
3. Consider implementing caching
4. Monitor database query performance

### Incorrect Recommendations
1. Verify scoring algorithms in `recommendationEngine.js`
2. Check data quality in database
3. Adjust scoring weights
4. Review filter criteria

## API Reference

All endpoints support these common parameters:
- `limit`: Number of results (default: 5-10 depending on endpoint)
- Authenticated endpoints require `Authorization: Bearer <token>` header

For detailed API documentation, see `API_REFERENCE.md`.

## Conclusion

The AI Recommendation System enhances user experience by:
- Showing relevant products based on user behavior
- Increasing product discovery
- Improving conversion rates
- Providing personalized shopping experience

All algorithms are production-ready and optimized for performance.
