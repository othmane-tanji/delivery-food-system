import React from 'react';
import { Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const MenuItemCard = ({ item, restaurantId }) => {
  const { cart, addToCart, updateQuantity, removeFromCart } = useCart();
  const cartItem = cart.find((cartItem) => cartItem.id === item.id);
  const quantity = cartItem?.quantity || 0;

  const handleAdd = () => {
    if (quantity === 0) {
      addToCart(item, restaurantId);
    } else {
      updateQuantity(item.id, quantity + 1);
    }
  };

  const handleRemove = () => {
    if (quantity === 1) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, quantity - 1);
    }
  };

  return (
    <div className={`card ${!item.available ? 'opacity-50' : ''}`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-gray-900">{item.name}</h4>
          {!item.available && (
            <span className="text-xs text-red-600 font-medium">Unavailable</span>
          )}
        </div>
        <span className="text-xl font-bold text-primary-600">
          ${item.price.toFixed(2)}
        </span>
      </div>
      {item.available && (
        <div className="flex items-center justify-end gap-2 mt-4">
          {quantity > 0 ? (
            <>
              <button
                onClick={handleRemove}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={handleAdd}
                className="p-2 rounded-full bg-primary-100 hover:bg-primary-200 transition-colors"
              >
                <Plus className="w-4 h-4 text-primary-600" />
              </button>
            </>
          ) : (
            <button
              onClick={handleAdd}
              className="btn-primary text-sm py-1 px-3 flex items-center gap-1"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default MenuItemCard;

