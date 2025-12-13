import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, User, LogOut } from 'lucide-react';
import { restaurantApi, ratingApi } from '../api/api';
import RestaurantCard from '../components/RestaurantCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ShoppingCart from '../components/ShoppingCart';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [ratings, setRatings] = useState({});
  const { user, isAuthenticated, logout, isAdmin, isDeliveryPerson } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await restaurantApi.getAll();
        const restaurantsData = response.data;
        setRestaurants(restaurantsData);

        // Fetch ratings for each restaurant
        const ratingsPromises = restaurantsData.map(async (restaurant) => {
          try {
            const ratingResponse = await ratingApi.getByRestaurant(restaurant.id);
            const restaurantRatings = ratingResponse.data;
            if (restaurantRatings.length > 0) {
              const average =
                restaurantRatings.reduce((sum, r) => sum + r.score, 0) /
                restaurantRatings.length;
              return { id: restaurant.id, average };
            }
            return { id: restaurant.id, average: null };
          } catch {
            return { id: restaurant.id, average: null };
          }
        });

        const ratingsResults = await Promise.all(ratingsPromises);
        const ratingsMap = {};
        ratingsResults.forEach((r) => {
          ratingsMap[r.id] = r.average;
        });
        setRatings(ratingsMap);
      } catch (error) {
        console.error('Failed to fetch restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-primary-600">🍔 Food Delivery</h1>
            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search restaurants..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <>
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4" />
                    <span>{user.name}</span>
                  </div>
                  <button
                    onClick={() => navigate('/orders')}
                    className="btn-secondary text-sm"
                  >
                    My Orders
                  </button>
                  {isAdmin() && (
                    <button
                      onClick={() => navigate('/admin')}
                      className="btn-primary text-sm"
                    >
                      Admin
                    </button>
                  )}
                  {isDeliveryPerson() && (
                    <button
                      onClick={() => navigate('/delivery')}
                      className="btn-primary text-sm"
                    >
                      Deliveries
                    </button>
                  )}
                  <button
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="btn-secondary text-sm flex items-center gap-1"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/login')}
                    className="btn-secondary text-sm"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => navigate('/register')}
                    className="btn-primary text-sm"
                  >
                    Register
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-6">
              {filteredRestaurants.length} Restaurant{filteredRestaurants.length !== 1 ? 's' : ''} Available
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                  averageRating={ratings[restaurant.id]}
                />
              ))}
            </div>
            {filteredRestaurants.length === 0 && (
              <div className="text-center py-20 text-gray-500">
                <p className="text-lg">No restaurants found</p>
                <p className="text-sm">Try adjusting your search</p>
              </div>
            )}
          </>
        )}
      </main>

      <ShoppingCart />
    </div>
  );
};

export default HomePage;

