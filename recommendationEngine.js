// AI Recommendation Engine for E-commerce Platform
// Implements multiple recommendation strategies

class RecommendationEngine {
  constructor(db) {
    this.db = db;
  }

  // 1. Collaborative Filtering - Based on user purchase patterns
  async getCollaborativeRecommendations(customerId, limit = 5) {
    try {
      const query = `
        -- Find users who bought similar products
        WITH UserPurchases AS (
          SELECT DISTINCT o.customer_id, oi.product_id
          FROM Orders o
          JOIN Order_Includes oi ON o.order_id = oi.order_id
          WHERE o.customer_id = ?
        ),
        SimilarUsers AS (
          SELECT DISTINCT o.customer_id, COUNT(*) as common_products
          FROM Orders o
          JOIN Order_Includes oi ON o.order_id = oi.order_id
          WHERE oi.product_id IN (SELECT product_id FROM UserPurchases)
            AND o.customer_id != ?
          GROUP BY o.customer_id
          ORDER BY common_products DESC
          LIMIT 10
        )
        SELECT DISTINCT p.*, COUNT(*) as recommendation_score
        FROM SimilarUsers su
        JOIN Orders o ON su.customer_id = o.customer_id
        JOIN Order_Includes oi ON o.order_id = oi.order_id
        JOIN Product p ON oi.product_id = p.product_id
        WHERE p.product_id NOT IN (SELECT product_id FROM UserPurchases)
          AND p.stock > 0
        GROUP BY p.product_id
        ORDER BY recommendation_score DESC, p.price DESC
        LIMIT ?
      `;

      return await this.executeQuery(query, [customerId, customerId, limit]);
    } catch (error) {
      console.error('Collaborative filtering error:', error);
      return [];
    }
  }

  // 2. Content-Based Filtering - Similar products based on category/brand
  async getContentBasedRecommendations(productId, limit = 5) {
    try {
      const query = `
        SELECT p2.*,
          (CASE 
            WHEN p2.category = p1.category THEN 2 
            ELSE 0 
          END +
          CASE 
            WHEN p2.brand = p1.brand THEN 1 
            ELSE 0 
          END) as similarity_score
        FROM Product p1
        CROSS JOIN Product p2
        WHERE p1.product_id = ?
          AND p2.product_id != ?
          AND p2.stock > 0
          AND (p2.category = p1.category OR p2.brand = p1.brand)
        ORDER BY similarity_score DESC, ABS(p2.price - p1.price) ASC
        LIMIT ?
      `;

      return await this.executeQuery(query, [productId, productId, limit]);
    } catch (error) {
      console.error('Content-based filtering error:', error);
      return [];
    }
  }

  // 3. Trending Products - Most popular items recently
  async getTrendingProducts(limit = 10, days = 30) {
    try {
      const query = `
        SELECT p.*, 
          COUNT(oi.product_id) as order_count,
          SUM(oi.quantity) as total_sold,
          AVG(oi.price) as avg_price
        FROM Product p
        JOIN Order_Includes oi ON p.product_id = oi.product_id
        JOIN Orders o ON oi.order_id = o.order_id
        WHERE o.order_date >= DATE_SUB(NOW(), INTERVAL ? DAY)
          AND p.stock > 0
        GROUP BY p.product_id
        ORDER BY order_count DESC, total_sold DESC
        LIMIT ?
      `;

      return await this.executeQuery(query, [days, limit]);
    } catch (error) {
      console.error('Trending products error:', error);
      return [];
    }
  }

  // 4. Personalized Recommendations - Combines multiple strategies with interaction tracking
  async getPersonalizedRecommendations(customerId, limit = 10) {
    try {
      // Get user's interaction history (views, cart adds, purchases)
      const interactionHistory = await this.getUserInteractionHistory(customerId);
      
      if (interactionHistory.length === 0) {
        // New user - return trending products
        return await this.getTrendingProducts(limit);
      }

      // Get user's favorite categories and brands based on all interactions
      const preferences = await this.getUserPreferencesFromInteractions(customerId);
      
      const query = `
        SELECT DISTINCT p.*,
          (
            -- Score based on category preference
            (CASE WHEN p.category = ? THEN 5 ELSE 0 END) +
            -- Score based on brand preference
            (CASE WHEN p.brand = ? THEN 3 ELSE 0 END) +
            -- Score based on price range
            (CASE 
              WHEN p.price BETWEEN ? AND ? THEN 3
              WHEN p.price BETWEEN ? AND ? THEN 1
              ELSE 0
            END) +
            -- Boost for products similar to viewed items
            (SELECT COUNT(*) FROM User_Interactions ui 
             JOIN Product p2 ON ui.product_id = p2.product_id
             WHERE ui.customer_id = ? 
             AND (p2.category = p.category OR p2.brand = p.brand)
             AND ui.interaction_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
            ) * 2 +
            -- Boost for high stock
            (CASE WHEN p.stock > 10 THEN 1 ELSE 0 END)
          ) as recommendation_score
        FROM Product p
        WHERE p.product_id NOT IN (
          -- Exclude already purchased products
          SELECT DISTINCT product_id FROM User_Interactions 
          WHERE customer_id = ? AND interaction_type = 'purchase'
        )
        AND p.stock > 0
        ORDER BY recommendation_score DESC, p.product_id DESC
        LIMIT ?
      `;

      const minPrice = preferences.avgPrice * 0.7;
      const maxPrice = preferences.avgPrice * 1.5;
      const minPrice2 = preferences.avgPrice * 0.5;
      const maxPrice2 = preferences.avgPrice * 2;

      return await this.executeQuery(query, [
        preferences.favCategory,
        preferences.favBrand,
        minPrice, maxPrice,
        minPrice2, maxPrice2,
        customerId,
        customerId,
        limit
      ]);
    } catch (error) {
      console.error('Personalized recommendations error:', error);
      return await this.getTrendingProducts(limit);
    }
  }

  // 5. Smart Search with AI - Enhanced search with recommendations
  async smartSearch(searchTerm, limit = 20) {
    try {
      const query = `
        SELECT p.*,
          (
            -- Exact name match
            (CASE WHEN LOWER(p.product_name) LIKE LOWER(?) THEN 5 ELSE 0 END) +
            -- Partial name match
            (CASE WHEN LOWER(p.product_name) LIKE LOWER(?) THEN 3 ELSE 0 END) +
            -- Brand match
            (CASE WHEN LOWER(p.brand) LIKE LOWER(?) THEN 2 ELSE 0 END) +
            -- Category match
            (CASE WHEN LOWER(p.category) LIKE LOWER(?) THEN 2 ELSE 0 END) +
            -- Description match
            (CASE WHEN LOWER(p.description) LIKE LOWER(?) THEN 1 ELSE 0 END)
          ) as relevance_score
        FROM Product p
        WHERE p.stock > 0
          AND (
            LOWER(p.product_name) LIKE LOWER(?)
            OR LOWER(p.brand) LIKE LOWER(?)
            OR LOWER(p.category) LIKE LOWER(?)
            OR LOWER(p.description) LIKE LOWER(?)
          )
        ORDER BY relevance_score DESC, p.product_id DESC
        LIMIT ?
      `;

      const exactMatch = searchTerm;
      const partialMatch = `%${searchTerm}%`;

      return await this.executeQuery(query, [
        exactMatch, partialMatch, partialMatch, partialMatch, partialMatch,
        partialMatch, partialMatch, partialMatch, partialMatch,
        limit
      ]);
    } catch (error) {
      console.error('Smart search error:', error);
      return [];
    }
  }

  // 6. Frequently Bought Together
  async getFrequentlyBoughtTogether(productId, limit = 5) {
    try {
      const query = `
        SELECT p.*, COUNT(*) as frequency
        FROM Order_Includes oi1
        JOIN Order_Includes oi2 ON oi1.order_id = oi2.order_id
        JOIN Product p ON oi2.product_id = p.product_id
        WHERE oi1.product_id = ?
          AND oi2.product_id != ?
          AND p.stock > 0
        GROUP BY p.product_id
        ORDER BY frequency DESC
        LIMIT ?
      `;

      return await this.executeQuery(query, [productId, productId, limit]);
    } catch (error) {
      console.error('Frequently bought together error:', error);
      return [];
    }
  }

  // Helper: Get user purchase history
  async getUserPurchaseHistory(customerId) {
    const query = `
      SELECT DISTINCT p.*
      FROM Orders o
      JOIN Order_Includes oi ON o.order_id = oi.order_id
      JOIN Product p ON oi.product_id = p.product_id
      WHERE o.customer_id = ?
      ORDER BY o.order_date DESC
    `;
    return await this.executeQuery(query, [customerId]);
  }

  // Helper: Get user interaction history (views, cart, purchases)
  async getUserInteractionHistory(customerId) {
    const query = `
      SELECT DISTINCT p.*, ui.interaction_type, ui.interaction_date
      FROM User_Interactions ui
      JOIN Product p ON ui.product_id = p.product_id
      WHERE ui.customer_id = ?
      AND ui.interaction_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
      ORDER BY ui.interaction_date DESC
    `;
    return await this.executeQuery(query, [customerId]);
  }

  // Helper: Track user interaction
  async trackInteraction(customerId, productId, interactionType, sessionId = null) {
    const query = `
      INSERT INTO User_Interactions (customer_id, product_id, interaction_type, session_id)
      VALUES (?, ?, ?, ?)
    `;
    try {
      await this.executeQuery(query, [customerId, productId, interactionType, sessionId]);
      return true;
    } catch (error) {
      console.error('Track interaction error:', error);
      return false;
    }
  }

  // Helper: Get user preferences (from purchases)
  async getUserPreferences(customerId) {
    const query = `
      SELECT 
        (SELECT category FROM Product WHERE product_id IN (
          SELECT product_id FROM Order_Includes WHERE order_id IN (
            SELECT order_id FROM Orders WHERE customer_id = ?
          )
        ) GROUP BY category ORDER BY COUNT(*) DESC LIMIT 1) as favCategory,
        (SELECT brand FROM Product WHERE product_id IN (
          SELECT product_id FROM Order_Includes WHERE order_id IN (
            SELECT order_id FROM Orders WHERE customer_id = ?
          )
        ) GROUP BY brand ORDER BY COUNT(*) DESC LIMIT 1) as favBrand,
        (SELECT AVG(price) FROM Product WHERE product_id IN (
          SELECT product_id FROM Order_Includes WHERE order_id IN (
            SELECT order_id FROM Orders WHERE customer_id = ?
          )
        )) as avgPrice
    `;
    
    const results = await this.executeQuery(query, [customerId, customerId, customerId]);
    return results[0] || { favCategory: '', favBrand: '', avgPrice: 50000 };
  }

  // Helper: Get user preferences from all interactions (views, cart, purchases)
  async getUserPreferencesFromInteractions(customerId) {
    const query = `
      SELECT 
        (SELECT p.category FROM User_Interactions ui
         JOIN Product p ON ui.product_id = p.product_id
         WHERE ui.customer_id = ?
         AND ui.interaction_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
         GROUP BY p.category ORDER BY 
         SUM(CASE 
           WHEN ui.interaction_type = 'purchase' THEN 5
           WHEN ui.interaction_type = 'cart_add' THEN 3
           WHEN ui.interaction_type = 'view' THEN 1
           ELSE 0
         END) DESC LIMIT 1) as favCategory,
        (SELECT p.brand FROM User_Interactions ui
         JOIN Product p ON ui.product_id = p.product_id
         WHERE ui.customer_id = ?
         AND ui.interaction_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)
         GROUP BY p.brand ORDER BY 
         SUM(CASE 
           WHEN ui.interaction_type = 'purchase' THEN 5
           WHEN ui.interaction_type = 'cart_add' THEN 3
           WHEN ui.interaction_type = 'view' THEN 1
           ELSE 0
         END) DESC LIMIT 1) as favBrand,
        (SELECT AVG(p.price) FROM User_Interactions ui
         JOIN Product p ON ui.product_id = p.product_id
         WHERE ui.customer_id = ?
         AND ui.interaction_date >= DATE_SUB(NOW(), INTERVAL 30 DAY)) as avgPrice
    `;
    
    const results = await this.executeQuery(query, [customerId, customerId, customerId]);
    return results[0] || { favCategory: '', favBrand: '', avgPrice: 50000 };
  }

  // Helper: Execute query with promise
  executeQuery(sql, params) {
    return new Promise((resolve, reject) => {
      this.db.query(sql, params, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }
}

export default RecommendationEngine;
