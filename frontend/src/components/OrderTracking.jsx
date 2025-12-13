import React, { useState, useEffect } from 'react';
import { Package, CheckCircle, Clock, Truck, XCircle } from 'lucide-react';
import { orderApi, deliveryApi } from '../api/api';
import LoadingSpinner from './LoadingSpinner';
import DeliveryStatus from './DeliveryStatus';

const OrderTracking = ({ orderId }) => {
  const [order, setOrder] = useState(null);
  const [delivery, setDelivery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');
        
        // Fetch order first
        const orderResponse = await orderApi.getById(orderId);
        if (!orderResponse.data) {
          setError('Order not found');
          setOrder(null);
          return;
        }
        setOrder(orderResponse.data);
        
        // Try to fetch delivery, but don't fail if it doesn't exist
        try {
          const deliveryResponse = await deliveryApi.getById(orderId);
          if (deliveryResponse?.data) {
            setDelivery(deliveryResponse.data);
          } else {
            setDelivery(null);
          }
        } catch (deliveryErr) {
          // Delivery might not exist yet, that's okay - don't show error
          console.log('Delivery not found for order:', orderId);
          setDelivery(null);
        }
      } catch (err) {
        console.error('Error fetching order:', err);
        setError(err.response?.data?.message || err.message || 'Failed to load order details');
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchData();
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="text-center p-8 text-red-600">
        {error || 'Order not found'}
      </div>
    );
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <Clock className="w-6 h-6 text-yellow-500" />;
      case 'ACCEPTED':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'REJECTED':
        return <XCircle className="w-6 h-6 text-red-500" />;
      case 'IN_DELIVERY':
        return <Truck className="w-6 h-6 text-blue-500" />;
      case 'DELIVERED':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      default:
        return <Package className="w-6 h-6 text-gray-500" />;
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
      case 'IN_DELIVERY':
        return 'bg-blue-100 text-blue-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="card">
      <div className="flex items-center gap-4 mb-6">
        {getStatusIcon(order.status)}
        <div>
          <h3 className="text-xl font-bold">Order #{order.id}</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
            {order.status.replace('_', ' ')}
          </span>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div>
          <span className="text-sm text-gray-600">Customer:</span>
          <p className="font-semibold">{order.customerName}</p>
        </div>
        <div>
          <span className="text-sm text-gray-600">Restaurant ID:</span>
          <p className="font-semibold">{order.restaurantId}</p>
        </div>
        {order.userId && (
          <div>
            <span className="text-sm text-gray-600">User ID:</span>
            <p className="font-semibold">{order.userId}</p>
          </div>
        )}
        {delivery?.deliveryPersonName && (
          <div>
            <span className="text-sm text-gray-600">Delivery Person:</span>
            <p className="font-semibold">{delivery.deliveryPersonName}</p>
          </div>
        )}
      </div>

      {delivery ? (
        <DeliveryStatus delivery={delivery} />
      ) : (
        <div className="border-t pt-6">
          <p className="text-sm text-gray-500">Delivery information will be available once the order is accepted.</p>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;

