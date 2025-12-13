import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { authApi, orderApi, deliveryApi } from '../api/api';
import LoadingSpinner from './LoadingSpinner';

const AssignDeliveryModal = ({ orderId, onClose, onSuccess }) => {
  const [deliveryPersons, setDeliveryPersons] = useState([]);
  const [selectedPersonId, setSelectedPersonId] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDeliveryPersons = async () => {
      try {
        const response = await authApi.getDeliveryPersons();
        setDeliveryPersons(response.data);
      } catch (err) {
        setError('Failed to load delivery persons');
      } finally {
        setFetching(false);
      }
    };
    fetchDeliveryPersons();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedPersonId) {
      setError('Please select a delivery person');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const selectedPerson = deliveryPersons.find(p => p.id === Number(selectedPersonId));
      if (!selectedPerson) {
        setError('Selected delivery person not found');
        setLoading(false);
        return;
      }

      // Try assigning through order service first
      try {
        await orderApi.assignDeliveryPerson(orderId, {
          deliveryPersonId: Number(selectedPersonId),
          deliveryPersonName: selectedPerson.name,
        });
        onSuccess();
      } catch (orderErr) {
        // If order service fails, try directly through delivery service
        console.warn('Order service assignment failed, trying delivery service directly:', orderErr);
        await deliveryApi.assignDeliveryPerson(orderId, {
          deliveryPersonId: Number(selectedPersonId),
          deliveryPersonName: selectedPerson.name,
        });
        onSuccess();
      }
    } catch (err) {
      console.error('Assignment error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to assign delivery person';
      setError(errorMessage);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">Assign Delivery Person</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {fetching ? (
            <div className="flex justify-center py-8">
              <LoadingSpinner />
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Delivery Person
                </label>
                {deliveryPersons.length === 0 ? (
                  <p className="text-sm text-gray-500">No delivery persons available. Please register delivery persons first.</p>
                ) : (
                  <select
                    value={selectedPersonId}
                    onChange={(e) => setSelectedPersonId(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  >
                    <option value="">-- Select Delivery Person --</option>
                    {deliveryPersons.map((person) => (
                      <option key={person.id} value={person.id}>
                        {person.name} ({person.email})
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary flex-1"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1 flex items-center justify-center"
                  disabled={loading || deliveryPersons.length === 0}
                >
                  {loading ? <LoadingSpinner size="sm" /> : 'Assign'}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default AssignDeliveryModal;

