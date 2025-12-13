import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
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

// Restaurant APIs
export const restaurantApi = {
  getAll: () => api.get('/restaurants'),
  getById: (id) => api.get(`/restaurants/${id}`),
  create: (restaurant) => api.post('/restaurants', restaurant),
  getMenu: (id) => api.get(`/restaurants/${id}/menu`),
  addMenuItem: (id, item) => api.post(`/restaurants/${id}/menu`, item),
};

// Order APIs
export const orderApi = {
  create: (order) => api.post('/orders', order),
  getById: (id) => api.get(`/orders/${id}`),
  getAll: () => api.get('/orders'),
  getByUser: (userId) => api.get(`/orders/user/${userId}`),
  getOrderItems: (id) => api.get(`/orders/${id}/items`),
  updateStatus: (id, status) => api.put(`/orders/${id}/status?status=${status}`),
  assignDeliveryPerson: (id, request) => api.put(`/orders/${id}/assign-delivery`, request),
};

// Delivery APIs
export const deliveryApi = {
  create: (delivery) => api.post('/deliveries', delivery),
  getById: (id) => api.get(`/deliveries/${id}`),
  getByOrderId: (orderId) => api.get(`/deliveries/order/${orderId}`),
  updateStatus: (id, status) => api.put(`/deliveries/${id}/status/${status}`),
  assignDeliveryPerson: (orderId, request) => api.put(`/deliveries/order/${orderId}/assign`, request),
  getByPerson: (personId) => api.get(`/deliveries/person/${personId}`),
  getUnassigned: () => api.get('/deliveries/unassigned'),
  estimateTime: (origin, destination) => 
    api.get('/deliveries/estimate', { params: { origin, destination } }),
};

// Rating APIs
export const ratingApi = {
  create: (rating) => api.post('/ratings', rating),
  getByRestaurant: (id) => api.get(`/ratings/restaurant/${id}`),
};

// Auth APIs
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getDeliveryPersons: () => api.get('/auth/delivery-persons'),
  registerDeliveryPerson: (data) => api.post('/auth/register-delivery-person', data),
};

export default api;

