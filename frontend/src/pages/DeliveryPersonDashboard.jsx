import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, CheckCircle, Truck, MapPin, Clock } from 'lucide-react';
import { deliveryApi, orderApi } from '../api/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const DeliveryPersonDashboard = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, logout, isDeliveryPerson } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isDeliveryPerson()) {
      navigate('/');
      return;
    }
    fetchMyDeliveries();
  }, [user]);

  const fetchMyDeliveries = async () => {
    try {
      const response = await deliveryApi.getByPerson(user.userId);
      setDeliveries(response.data);
    } catch (err) {
      setError('Failed to load deliveries');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (deliveryId, newStatus) => {
    try {
      await deliveryApi.updateStatus(deliveryId, newStatus);
      
      // If delivered, update order status too
      if (newStatus === 'DELIVERED') {
        const delivery = deliveries.find(d => d.id === deliveryId);
        if (delivery?.orderId) {
          await orderApi.updateStatus(delivery.orderId, 'DELIVERED');
        }
      }
      
      fetchMyDeliveries(); // Refresh
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'CREATED':
      case 'PICKED_UP':
        return <Truck className="w-5 h-5 text-blue-500" />;
      case 'DELIVERING':
        return <MapPin className="w-5 h-5 text-yellow-500" />;
      case 'DELIVERED':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Package className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'CREATED':
      case 'PICKED_UP':
        return 'bg-blue-100 text-blue-800';
      case 'DELIVERING':
        return 'bg-yellow-100 text-yellow-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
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
            <h1 className="text-3xl font-bold text-primary-600">Delivery Dashboard</h1>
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
          <p className="text-gray-600 mt-2">Welcome, {user?.name}</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">My Deliveries</h2>
          <p className="text-gray-600">Manage your assigned delivery orders</p>
        </div>

        {deliveries.length === 0 ? (
          <div className="text-center py-20">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No deliveries assigned to you yet</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {deliveries.map((delivery) => (
              <div key={delivery.id} className="card">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(delivery.status)}
                    <div>
                      <h3 className="text-xl font-bold">Order #{delivery.orderId}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(delivery.status)}`}>
                        {delivery.status.replace('_', ' ')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  {delivery.currentLocation && (
                    <p><span className="font-semibold">Current Location:</span> {delivery.currentLocation}</p>
                  )}
                  {delivery.deliveryPersonName && (
                    <p><span className="font-semibold">Assigned to:</span> {delivery.deliveryPersonName}</p>
                  )}
                </div>

                <div className="flex gap-3 pt-4 border-t">
                  {delivery.status === 'PICKED_UP' && (
                    <button
                      onClick={() => handleUpdateStatus(delivery.id, 'DELIVERING')}
                      className="btn-primary"
                    >
                      Start Delivery
                    </button>
                  )}
                  {delivery.status === 'DELIVERING' && (
                    <button
                      onClick={() => handleUpdateStatus(delivery.id, 'DELIVERED')}
                      className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                      Mark as Delivered
                    </button>
                  )}
                  {delivery.status === 'DELIVERED' && (
                    <span className="text-green-600 font-semibold">✓ Delivered</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DeliveryPersonDashboard;

