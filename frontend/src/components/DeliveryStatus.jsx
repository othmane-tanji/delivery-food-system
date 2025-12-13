import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Truck, CheckCircle } from 'lucide-react';
import { deliveryApi } from '../api/api';

const DeliveryStatus = ({ delivery }) => {
  const [estimatedTime, setEstimatedTime] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (delivery?.currentLocation) {
      setLoading(true);
      deliveryApi
        .estimateTime('Restaurant', delivery.currentLocation)
        .then((response) => {
          setEstimatedTime(response.data);
        })
        .catch(() => {
          setEstimatedTime('Unable to estimate');
        })
        .finally(() => setLoading(false));
    }
  }, [delivery?.currentLocation]);

  const getStatusSteps = () => {
    const steps = [
      { status: 'CREATED', label: 'Order Created', icon: Clock },
      { status: 'PICKED_UP', label: 'Picked Up', icon: Truck },
      { status: 'DELIVERING', label: 'On the Way', icon: MapPin },
      { status: 'DELIVERED', label: 'Delivered', icon: CheckCircle },
    ];

    const currentIndex = steps.findIndex((s) => s.status === delivery.status);
    return steps.map((step, index) => ({
      ...step,
      completed: index <= currentIndex,
      current: index === currentIndex,
    }));
  };

  const steps = getStatusSteps();

  return (
    <div className="border-t pt-6">
      <h4 className="font-semibold mb-4">Delivery Status</h4>
      
      <div className="space-y-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.status} className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  step.completed
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p
                  className={`font-medium ${
                    step.completed ? 'text-gray-900' : 'text-gray-500'
                  }`}
                >
                  {step.label}
                </p>
                {step.current && delivery.currentLocation && (
                  <p className="text-sm text-gray-600">
                    Location: {delivery.currentLocation}
                  </p>
                )}
              </div>
              {step.current && (
                <div className="w-2 h-2 bg-primary-600 rounded-full animate-pulse"></div>
              )}
            </div>
          );
        })}
      </div>

      {delivery.deliveryPersonName && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <span className="text-sm text-gray-600">Delivery Person: </span>
          <span className="font-semibold">{delivery.deliveryPersonName}</span>
        </div>
      )}

      {estimatedTime && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <span className="text-sm text-blue-700">
            Estimated arrival: {estimatedTime}
          </span>
        </div>
      )}
    </div>
  );
};

export default DeliveryStatus;

