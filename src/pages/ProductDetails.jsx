import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';
import Button from '../components/Button';
import RecommendationSection from '../components/RecommendationSection';
import api from '../services/api';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    loadProduct();
    trackProductView();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getProductById(id);
      setProduct(response.data);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setLoading(false);
    }
  };

  // Track product view for recommendations
  const trackProductView = async () => {
    try {
      await api.post('/interactions/view', {
        customerId: user?.customer_id || null,
        productId: id,
        sessionId: getSessionId()
      });
      console.log('✅ Product view tracked');
    } catch (error) {
      console.error('Failed to track view:', error);
      // Don't show error to user, tracking is non-critical
    }
  };

  // Track cart addition for recommendations
  const trackCartAddition = async () => {
    try {
      if (user?.customer_id) {
        await api.post('/interactions/cart-add', {
          customerId: user.customer_id,
          productId: product.product_id,
          sessionId: getSessionId()
        });
        console.log('✅ Cart addition tracked');
      }
    } catch (error) {
      console.error('Failed to track cart add:', error);
    }
  };

  // Get or create session ID
  const getSessionId = () => {
    let sessionId = sessionStorage.getItem('session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('session_id', sessionId);
    }
    return sessionId;
  };

  const handleAddToCart = async () => {
    setAddingToCart(true);
    const result = await addToCart(product.product_id, quantity);
    
    if (result.success) {
      await trackCartAddition();
      alert('Product added to cart!');
    } else {
      alert(result.error || 'Failed to add to cart');
    }
    
    setAddingToCart(false);
  };

  const handleBuyNow = async () => {
    const result = await addToCart(product.product_id, quantity);
    if (result.success) {
      await trackCartAddition();
      navigate('/cart');
    } else {
      alert(result.error || 'Failed to proceed');
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <Button onClick={() => navigate('/products')}>Back to Products</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="text-primary-600 hover:text-primary-700 mb-6 flex items-center"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
          </svg>
          Back
        </button>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-gray-100 rounded-lg p-8">
              {product.image_url ? (
                <img 
                  src={product.image_url} 
                  alt={product.product_name}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = 'https://via.placeholder.com/600x600?text=No+Image'; }}
                  className="max-w-full max-h-96 object-contain"
                />
              ) : (
                <svg className="w-64 h-64 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {product.product_name}
              </h1>
              <p className="text-xl text-gray-600 mb-4">{product.brand}</p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-primary-600">
                  ₹{product.price?.toLocaleString('en-IN')}
                </span>
                {product.stock > 0 ? (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                    In Stock ({product.stock} available)
                  </span>
                ) : (
                  <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold">
                    Out of Stock
                  </span>
                )}
              </div>

              {product.description && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Description</h2>
                  <p className="text-gray-700">{product.description}</p>
                </div>
              )}

              {product.specifications && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-2">Specifications</h2>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                      {product.specifications}
                    </pre>
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Quantity</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="bg-gray-200 hover:bg-gray-300 w-10 h-10 rounded-lg font-bold"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="bg-gray-200 hover:bg-gray-300 w-10 h-10 rounded-lg font-bold disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  loading={addingToCart}
                  variant="outline"
                  size="lg"
                  className="flex-1"
                >
                  Add to Cart
                </Button>
                <Button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  size="lg"
                  className="flex-1"
                >
                  Buy Now
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="mt-12">
          <RecommendationSection
            type="similar"
            title="Similar Products You Might Like"
            productId={product.product_id}
            limit={5}
          />
        </div>

        <div className="mt-12">
          <RecommendationSection
            type="bought-together"
            title="Frequently Bought Together"
            productId={product.product_id}
            limit={5}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
