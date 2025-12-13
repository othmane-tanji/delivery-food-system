import React, { useState, useEffect } from 'react';
import { Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import OrderTracking from '../components/OrderTracking';
import RatingModal from '../components/RatingModal';
import { orderApi } from '../api/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderHistoryPage = () => {
  const [orderId, setOrderId] = useState('');
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingOrderId, setRatingOrderId] = useState(null);
  const [ratingRestaurantId, setRatingRestaurantId] = useState(null);
  const [order, setOrder] = useState(null);
  const [myOrders, setMyOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.userId) {
      fetchMyOrders();
    }
  }, [user]);

  // Refresh orders when component becomes visible
  useEffect(() => {
    const handleFocus = () => {
      if (user?.userId) {
        fetchMyOrders();
      }
    };
    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, [user]);

  const fetchMyOrders = async () => {
    try {
      const response = await orderApi.getByUser(user.userId);
      setMyOrders(response.data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    if (orderId.trim()) {
      try {
        const response = await orderApi.getById(orderId.trim());
        setOrder(response.data);
        setSelectedOrderId(orderId.trim());
        setRatingRestaurantId(response.data.restaurantId);
      } catch (error) {
        alert('Order not found. Please check the order ID.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-primary-600">Track Your Order</h1>
            <button
              onClick={() => navigate('/')}
              className="btn-secondary"
            >
              Back to Restaurants
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card mb-8">
          <form onSubmit={handleTrackOrder} className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order ID
              </label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Enter your order ID"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-end">
              <button type="submit" className="btn-primary">
                Track Order
              </button>
            </div>
          </form>
        </div>

        {selectedOrderId && (
          <div className="mb-6">
            <OrderTracking orderId={selectedOrderId} />
            <div className="mt-4 flex gap-4">
              <button
                onClick={() => {
                  setRatingOrderId(selectedOrderId);
                  setShowRatingModal(true);
                }}
                className="btn-secondary"
              >
                Rate Order
              </button>
              <button
                onClick={() => {
                  setSelectedOrderId(null);
                  setOrderId('');
                  setOrder(null);
                }}
                className="btn-secondary"
              >
                Track Another Order
              </button>
            </div>
          </div>
        )}

        {!selectedOrderId && (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">My Orders</h2>
              {loadingOrders ? (
                <div className="flex justify-center py-8">
                  <LoadingSpinner />
                </div>
              ) : myOrders.length === 0 ? (
                <div className="text-center py-12 bg-white rounded-lg shadow">
                  <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">You haven't placed any orders yet</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {myOrders.map((order) => (
                    <div
                      key={order.id}
                      className="card cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => {
                        setOrderId(order.id.toString());
                        setSelectedOrderId(order.id);
                        setRatingRestaurantId(order.restaurantId);
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-lg">Order #{order.id}</h3>
                          <p className="text-sm text-gray-600">Restaurant ID: {order.restaurantId}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                          order.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' :
                          order.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="text-center py-8 border-t">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">Or enter an order ID to track a specific order</p>
            </div>
          </>
        )}

        {showRatingModal && (
          <RatingModal
            orderId={ratingOrderId}
            restaurantId={ratingRestaurantId}
            onClose={() => {
              setShowRatingModal(false);
              setRatingOrderId(null);
              setRatingRestaurantId(null);
            }}
            onSuccess={() => {
              setShowRatingModal(false);
              setRatingOrderId(null);
              setRatingRestaurantId(null);
              alert('Rating submitted successfully!');
            }}
          />
        )}
      </main>
    </div>
  );
};

export default OrderHistoryPage;

