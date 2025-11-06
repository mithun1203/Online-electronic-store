import React, { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart when user logs in
  useEffect(() => {
    if (isAuthenticated && user?.customer_id) {
      loadCart();
    } else {
      setCart(null);
      setCartItems([]);
    }
  }, [isAuthenticated, user]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const response = await cartAPI.getCart(user.customer_id);
      setCart(response.data.cart);
      setCartItems(response.data.items || []);
    } catch (error) {
      console.error('Error loading cart:', error);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    if (!isAuthenticated) {
      return { success: false, error: 'Please login to add items to cart' };
    }

    try {
      const response = await cartAPI.addToCart(user.customer_id, productId, quantity);
      await loadCart(); // Reload cart after adding
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Error adding to cart:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to add item to cart' 
      };
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (!cart) return { success: false, error: 'Cart not found' };

    try {
      await cartAPI.updateCartItem(cart.cart_id, productId, quantity);
      await loadCart();
      return { success: true };
    } catch (error) {
      console.error('Error updating quantity:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to update quantity' 
      };
    }
  };

  const removeFromCart = async (productId) => {
    if (!cart) return { success: false, error: 'Cart not found' };

    try {
      await cartAPI.removeFromCart(cart.cart_id, productId);
      await loadCart();
      return { success: true };
    } catch (error) {
      console.error('Error removing from cart:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to remove item' 
      };
    }
  };

  const clearCart = async () => {
    if (!cart) return { success: false, error: 'Cart not found' };

    try {
      await cartAPI.clearCart(cart.cart_id);
      setCartItems([]);
      setCart({ ...cart, sub_total: 0 });
      return { success: true };
    } catch (error) {
      console.error('Error clearing cart:', error);
      return { 
        success: false, 
        error: error.response?.data?.message || 'Failed to clear cart' 
      };
    }
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const getTaxAmount = () => {
    const subtotal = getCartTotal();
    return subtotal * 0.18; // 18% GST
  };

  const getFinalTotal = () => {
    return getCartTotal() + getTaxAmount();
  };

  const value = {
    cart,
    cartItems,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    loadCart,
    getCartTotal,
    getCartCount,
    getTaxAmount,
    getFinalTotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
