import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import OrderTracking from '../components/OrderTracking';
import RatingModal from '../components/RatingModal';
import { orderApi, restaurantApi } from '../api/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const OrderDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingRestaurantId, setRatingRestaurantId] = useState(null);
  const [order, setOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [restaurant, setRestaurant] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        // Fetch order
        const orderResponse = await orderApi.getById(id);
        const orderData = orderResponse.data;
        setOrder(orderData);
        setRatingRestaurantId(orderData.restaurantId);

        // Fetch order items
        const itemsResponse = await orderApi.getOrderItems(id);
        setOrderItems(itemsResponse.data);

        // Fetch restaurant details
        if (orderData.restaurantId) {
          try {
            const restaurantResponse = await restaurantApi.getById(orderData.restaurantId);
            setRestaurant(restaurantResponse.data);
            
            // Fetch menu to get item details
            const menuResponse = await restaurantApi.getMenu(orderData.restaurantId);
            setMenuItems(menuResponse.data);
          } catch (err) {
            console.error('Failed to fetch restaurant details:', err);
          }
        }
      } catch (error) {
        console.error('Failed to fetch order details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate('/orders')}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to My Orders</span>
          </button>
          <h1 className="text-3xl font-bold text-primary-600">Order Details</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            {id && <OrderTracking orderId={id} />}
            
            {/* Order Items Section */}
            {order && (
              <div className="card mt-6">
                <h2 className="text-2xl font-bold mb-4">Order Items</h2>
                
                {restaurant && (
                  <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                    <h3 className="font-semibold text-lg">{restaurant.name}</h3>
                    <p className="text-sm text-gray-600">{restaurant.address}</p>
                  </div>
                )}

                {orderItems.length === 0 ? (
                  <p className="text-gray-500">No items found for this order.</p>
                ) : (
                  <div className="space-y-3">
                    {orderItems.map((item) => {
                      const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
                      return (
                        <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <h4 className="font-semibold">
                              {menuItem ? menuItem.name : `Menu Item #${item.menuItemId}`}
                            </h4>
                            {menuItem && (
                              <p className="text-sm text-gray-600">
                                ${menuItem.price.toFixed(2)} each
                              </p>
                            )}
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">Quantity: {item.quantity}</p>
                            {menuItem && (
                              <p className="text-sm text-gray-600">
                                ${(menuItem.price * item.quantity).toFixed(2)}
                              </p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    {menuItems.length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold">Total:</span>
                          <span className="text-xl font-bold text-primary-600">
                            ${orderItems.reduce((total, item) => {
                              const menuItem = menuItems.find(mi => mi.id === item.menuItemId);
                              return total + (menuItem ? menuItem.price * item.quantity : 0);
                            }, 0).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {order && (
              <div className="mt-6 flex gap-4">
                <button
                  onClick={() => {
                    setShowRatingModal(true);
                  }}
                  className="btn-secondary"
                >
                  Rate Order
                </button>
                <button
                  onClick={() => navigate('/orders')}
                  className="btn-secondary"
                >
                  Back to Orders
                </button>
              </div>
            )}
          </>
        )}

        {showRatingModal && (
          <RatingModal
            orderId={id}
            restaurantId={ratingRestaurantId}
            onClose={() => {
              setShowRatingModal(false);
            }}
            onSuccess={() => {
              setShowRatingModal(false);
              alert('Rating submitted successfully!');
            }}
          />
        )}
      </main>
    </div>
  );
};

export default OrderDetailsPage;

