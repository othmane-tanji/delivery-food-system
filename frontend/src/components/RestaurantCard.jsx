import React from 'react';
import { MapPin, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RestaurantCard = ({ restaurant, averageRating }) => {
  const navigate = useNavigate();

  return (
    <div
      className="card cursor-pointer transform hover:scale-105 transition-transform"
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
    >
      <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg mb-4 flex items-center justify-center">
        <span className="text-4xl text-white font-bold">
          {restaurant.name.charAt(0)}
        </span>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{restaurant.name}</h3>
      <div className="flex items-center text-gray-600 mb-2">
        <MapPin className="w-4 h-4 mr-1" />
        <span className="text-sm">{restaurant.address}</span>
      </div>
      {averageRating && (
        <div className="flex items-center">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
          <span className="text-sm font-semibold">{averageRating.toFixed(1)}</span>
        </div>
      )}
    </div>
  );
};

export default RestaurantCard;

