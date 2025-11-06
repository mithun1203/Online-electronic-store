import axios from 'axios';

// Configure base URL - Update this with your backend URL
const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ============ AUTH APIs ============
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  signup: (userData) => api.post('/auth/signup', userData),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

// ============ PRODUCT APIs ============
export const productAPI = {
  getAllProducts: (params) => api.get('/products', { params }),
  getProductById: (id) => api.get(`/products/${id}`),
  searchProducts: (query) => api.get('/products/search', { params: { q: query } }),
  filterProducts: (filters) => api.get('/products/filter', { params: filters }),
  getFeaturedProducts: () => api.get('/products/featured'),
  
  // Admin only
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
};

// ============ CATEGORY & BRAND APIs ============
export const categoryAPI = {
  getAllCategories: () => api.get('/categories'),
  getAllBrands: () => api.get('/brands'),
  getProductsByCategory: (category) => api.get(`/products/category/${category}`),
  getProductsByBrand: (brand) => api.get(`/products/brand/${brand}`),
};

// ============ CART APIs ============
export const cartAPI = {
  getCart: (customerId) => api.get(`/cart/${customerId}`),
  addToCart: (customerId, productId, quantity) => 
    api.post('/cart/add', { customerId, productId, quantity }),
  updateCartItem: (cartId, productId, quantity) => 
    api.put('/cart/update', { cartId, productId, quantity }),
  removeFromCart: (cartId, productId) => 
    api.delete('/cart/remove', { data: { cartId, productId } }),
  clearCart: (cartId) => api.delete(`/cart/${cartId}/clear`),
};

// ============ ORDER APIs ============
export const orderAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrderById: (orderId) => api.get(`/orders/${orderId}`),
  getUserOrders: (customerId) => api.get(`/orders/customer/${customerId}`),
  getAllOrders: () => api.get('/orders'), // Admin only
  updateOrderStatus: (orderId, status) => 
    api.put(`/orders/${orderId}/status`, { status }),
  cancelOrder: (orderId) => api.put(`/orders/${orderId}/cancel`),
};

// ============ PAYMENT APIs ============
export const paymentAPI = {
  createPayment: (paymentData) => api.post('/payments', paymentData),
  getPaymentByOrderId: (orderId) => api.get(`/payments/order/${orderId}`),
  updatePaymentStatus: (paymentId, status) => 
    api.put(`/payments/${paymentId}/status`, { status }),
};

// ============ SHIPMENT APIs ============
export const shipmentAPI = {
  createShipment: (shipmentData) => api.post('/shipments', shipmentData),
  getShipmentByOrderId: (orderId) => api.get(`/shipments/order/${orderId}`),
  updateShipmentStatus: (shipmentId, status) => 
    api.put(`/shipments/${shipmentId}/status`, { status }),
  trackShipment: (trackingNo) => api.get(`/shipments/track/${trackingNo}`),
};

// ============ USER/CUSTOMER APIs ============
export const customerAPI = {
  getProfile: (customerId) => api.get(`/customers/${customerId}`),
  updateProfile: (customerId, profileData) => 
    api.put(`/customers/${customerId}`, profileData),
  deleteAccount: (customerId) => api.delete(`/customers/${customerId}`),
  addPhoneNumber: (customerId, phoneNo) => 
    api.post(`/customers/${customerId}/phone`, { phoneNo }),
  removePhoneNumber: (customerId, phoneNo) => 
    api.delete(`/customers/${customerId}/phone/${phoneNo}`),
};

// ============ ADMIN APIs ============
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard'),
  getAllCustomers: () => api.get('/admin/customers'),
  getAllAdmins: () => api.get('/admin/admins'),
  createAdmin: (adminData) => api.post('/admin/admins', adminData),
  updateAdmin: (adminId, adminData) => api.put(`/admin/admins/${adminId}`, adminData),
  deleteAdmin: (adminId) => api.delete(`/admin/admins/${adminId}`),
};

export default api;
