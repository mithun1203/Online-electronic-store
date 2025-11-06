import { useState, useEffect } from 'react';
import ProductCard from './ProductCard';
import Loading from './Loading';
import api from '../services/api';

const RecommendationSection = ({ type, title, userId, productId, searchQuery, limit = 5 }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecommendations();
  }, [type, userId, productId, searchQuery]);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);
    
    try {
      let response;
      
      switch (type) {
        case 'personalized':
          if (!userId) {
            setLoading(false);
            return;
          }
          response = await api.get(`/recommendations/personalized/${userId}?limit=${limit}`);
          break;
          
        case 'similar':
          if (!productId) {
            setLoading(false);
            return;
          }
          response = await api.get(`/recommendations/similar/${productId}?limit=${limit}`);
          break;
          
        case 'trending':
          response = await api.get(`/recommendations/trending?limit=${limit}`);
          break;
          
        case 'bought-together':
          if (!productId) {
            setLoading(false);
            return;
          }
          response = await api.get(`/recommendations/bought-together/${productId}?limit=${limit}`);
          break;
          
        case 'collaborative':
          if (!userId) {
            setLoading(false);
            return;
          }
          response = await api.get(`/recommendations/collaborative/${userId}?limit=${limit}`);
          break;
          
        case 'search':
          if (!searchQuery) {
            setLoading(false);
            return;
          }
          response = await api.get(`/recommendations/smart-search?q=${encodeURIComponent(searchQuery)}&limit=${limit}`);
          break;
          
        default:
          throw new Error('Invalid recommendation type');
      }
      
      const data = response.data.recommendations || response.data.results || [];
      console.log(`✅ ${type} recommendations loaded:`, data.length, 'products');
      setRecommendations(data);
    } catch (error) {
      console.error(`❌ ${type} recommendation error:`, error.response?.data || error.message);
      console.error('Full error:', error);
      // Don't set error state for empty results
      if (error.response?.status !== 404) {
        setError(error.message);
      }
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="my-8">
        <h2 className="text-2xl font-bold mb-4">{title}</h2>
        <div className="flex items-center justify-center py-8">
          <Loading />
          <span className="ml-3 text-gray-600">Loading recommendations...</span>
        </div>
      </div>
    );
  }

  // Don't show section if there's an error or no recommendations
  if (error) {
    console.warn(`Recommendation section "${title}" hidden due to error:`, error);
    return null;
  }
  
  if (recommendations.length === 0) {
    console.info(`Recommendation section "${title}" hidden - no products to show`);
    return null;
  }

  return (
    <div className="my-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        {type === 'personalized' && (
          <span className="text-sm text-blue-600 font-medium">
            🤖 AI Powered
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {recommendations.map((product) => (
          <ProductCard key={product.product_id} product={product} />
        ))}
      </div>
      
      {recommendations.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 text-center">
          {type === 'similar' && '✨ Products similar to what you\'re viewing'}
          {type === 'trending' && '🔥 Hot products right now'}
          {type === 'bought-together' && '🛒 Customers also bought these'}
          {type === 'personalized' && '💎 Specially picked for you'}
          {type === 'collaborative' && '👥 Popular among similar customers'}
        </div>
      )}
    </div>
  );
};

export default RecommendationSection;
