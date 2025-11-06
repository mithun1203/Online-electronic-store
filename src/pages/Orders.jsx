import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';
import Loading from '../components/Loading';

const Orders = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancellingOrderId, setCancellingOrderId] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);

      // Check if user is logged in
      if (!user) {
        setError('Please login to view your orders');
        navigate('/login');
        return;
      }

      // Check if user is a customer (not admin)
      if (user.role === 'admin' || !user.customer_id) {
        setError('Orders page is for customers only. Please use Admin Dashboard to view all orders.');
        return;
      }

      const response = await orderAPI.getUserOrders(user.customer_id);
      console.log('Orders response:', response.data); // Debug log
      setOrders(response.data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
      setError(error.response?.data?.error || 'Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Pending: 'bg-yellow-100 text-yellow-800',
      Shipped: 'bg-blue-100 text-blue-800',
      Delivered: 'bg-green-100 text-green-800',
      Cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // Calculate estimated delivery date (2-5 days from order date)
  const getEstimatedDeliveryDate = (orderDate, orderId) => {
    const date = new Date(orderDate);
    // Use order_id to consistently generate the same random days (2-5) for each order
    const daysToAdd = 2 + (orderId % 4); // Results in 2, 3, 4, or 5 days
    date.setDate(date.getDate() + daysToAdd);
    return date;
  };

  // Format delivery date
  const formatDeliveryDate = (orderDate, orderId) => {
    const deliveryDate = getEstimatedDeliveryDate(orderDate, orderId);
    return deliveryDate.toLocaleDateString('en-IN', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  // Cancel order handler
  const handleCancelOrder = async (orderId) => {
    // Confirmation dialog
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this order? This action cannot be undone.'
    );

    if (!confirmCancel) return;

    try {
      setCancellingOrderId(orderId);
      await orderAPI.cancelOrder(orderId);
      
      // Success notification
      alert('Order cancelled successfully!');
      
      // Reload orders to reflect the change
      await loadOrders();
    } catch (error) {
      console.error('Error cancelling order:', error);
      alert(error.response?.data?.error || 'Failed to cancel order. Please try again.');
    } finally {
      setCancellingOrderId(null);
    }
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Orders</h1>

        {error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <svg className="w-16 h-16 text-red-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
            </svg>
            <h2 className="text-xl font-bold text-red-800 mb-2">{error}</h2>
            {user?.role === 'admin' && (
              <button
                onClick={() => navigate('/admin/orders')}
                className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
              >
                Go to Admin Orders
              </button>
            )}
            {!user && (
              <button
                onClick={() => navigate('/login')}
                className="mt-4 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
              >
                Go to Login
              </button>
            )}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <svg className="w-24 h-24 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Orders Yet</h2>
            <p className="text-gray-600 mb-4">Start shopping to see your orders here!</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.order_id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      Order #{order.order_id}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Placed on {new Date(order.order_date).toLocaleDateString('en-IN')}
                    </p>
                    {order.status === 'Pending' && (
                      <p className="text-sm text-green-600 font-semibold mt-1">
                        🚚 Expected Delivery: {formatDeliveryDate(order.order_date, order.order_id)}
                      </p>
                    )}
                    {order.status === 'Shipped' && (
                      <p className="text-sm text-blue-600 font-semibold mt-1">
                        📦 Arriving by: {formatDeliveryDate(order.order_date, order.order_id)}
                      </p>
                    )}
                    {order.status === 'Delivered' && order.estimated_delivery_date && (
                      <p className="text-sm text-green-600 font-semibold mt-1">
                        ✅ Delivered on: {new Date(order.estimated_delivery_date).toLocaleDateString('en-IN')}
                      </p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>

                <div className="border-t pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Shipping Address</p>
                      <p className="font-semibold">
                        {order.street}, {order.city}, {order.state} - {order.pincode}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="text-2xl font-bold text-primary-600">
                        ₹{parseFloat(order.total_amount || 0).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                      </p>
                    </div>
                  </div>

                  {order.items && order.items.length > 0 && (
                    <div className="border-t pt-4">
                      <p className="font-semibold mb-2">Items:</p>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between text-sm">
                            <span>{item.product_name} x {item.quantity}</span>
                            <span>₹{(parseFloat(item.price || 0) * parseInt(item.quantity || 0)).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Cancel Order Button - Only show for Pending orders */}
                  {order.status === 'Pending' && (
                    <div className="border-t pt-4 mt-4">
                      <button
                        onClick={() => handleCancelOrder(order.order_id)}
                        disabled={cancellingOrderId === order.order_id}
                        className="w-full md:w-auto px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
                      >
                        {cancellingOrderId === order.order_id ? (
                          <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Cancelling...
                          </>
                        ) : (
                          <>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                            Cancel Order
                          </>
                        )}
                      </button>
                      <p className="text-xs text-gray-500 mt-2">
                        💡 You can cancel your order before it's shipped
                      </p>
                    </div>
                  )}

                  {/* Cancelled Order Message */}
                  {order.status === 'Cancelled' && (
                    <div className="border-t pt-4 mt-4">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
                        <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                        </svg>
                        <span className="text-sm text-red-800 font-medium">This order has been cancelled</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
