import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Clock, Package, Truck } from 'lucide-react';
import { orderApi, deliveryApi } from '../api/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import AssignDeliveryModal from '../components/AssignDeliveryModal';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [deliveries, setDeliveries] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await orderApi.getAll();
      const ordersData = response.data;
      setOrders(ordersData);
      
      // Fetch delivery info for each order
      const deliveryPromises = ordersData.map(async (order) => {
        try {
          const deliveryResponse = await deliveryApi.getByOrderId(order.id);
          return { orderId: order.id, delivery: deliveryResponse.data };
        } catch (err) {
          console.error(`Failed to fetch delivery for order ${order.id}:`, err);
          return { orderId: order.id, delivery: null };
        }
      });
      
      const deliveryResults = await Promise.all(deliveryPromises);
      const deliveryMap = {};
      deliveryResults.forEach(({ orderId, delivery }) => {
        deliveryMap[orderId] = delivery;
      });
      setDeliveries(deliveryMap);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await orderApi.updateStatus(orderId, newStatus);
      fetchOrders(); // Refresh orders
    } catch (err) {
      alert('Failed to update order status');
    }
  };

  const handleAssignDelivery = (orderId) => {
    setSelectedOrderId(orderId);
    setShowAssignModal(true);
  };

  const handleAssignmentSuccess = () => {
    setShowAssignModal(false);
    setSelectedOrderId(null);
    fetchOrders(); // Refresh to show updated status
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case 'ACCEPTED':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'REJECTED':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'ACCEPTED':
        return 'bg-green-100 text-green-800';
      case 'REJECTED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-primary-600">Admin Dashboard</h1>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/')}
                className="btn-secondary"
              >
                View Site
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
                className="btn-secondary"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">All Orders</h2>
          <p className="text-gray-600">Manage and update order statuses</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No orders found</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div key={order.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getStatusIcon(order.status)}
                      <h3 className="text-xl font-bold">Order #{order.id}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><span className="font-semibold">Customer:</span> {order.customerName}</p>
                      <p><span className="font-semibold">User ID:</span> {order.userId}</p>
                      <p><span className="font-semibold">Restaurant ID:</span> {order.restaurantId}</p>
                    </div>
                  </div>
                </div>

                {deliveries[order.id] && deliveries[order.id].deliveryPersonName && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm">
                      <span className="font-semibold">Delivery Person:</span> {deliveries[order.id].deliveryPersonName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Status: {deliveries[order.id].status}
                    </p>
                  </div>
                )}

                {order.status === 'PENDING' && (
                  <div className="flex gap-3 pt-4 border-t">
                    <button
                      onClick={() => handleStatusUpdate(order.id, 'ACCEPTED')}
                      className="btn-primary flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Accept Order
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(order.id, 'REJECTED')}
                      className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 flex items-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject Order
                    </button>
                  </div>
                )}

                {order.status === 'ACCEPTED' && !deliveries[order.id]?.deliveryPersonId && (
                  <div className="pt-4 border-t">
                    <button
                      onClick={() => handleAssignDelivery(order.id)}
                      className="btn-primary flex items-center gap-2"
                    >
                      <Truck className="w-4 h-4" />
                      Assign Delivery Person
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {showAssignModal && (
          <AssignDeliveryModal
            orderId={selectedOrderId}
            onClose={() => {
              setShowAssignModal(false);
              setSelectedOrderId(null);
            }}
            onSuccess={handleAssignmentSuccess}
          />
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;

