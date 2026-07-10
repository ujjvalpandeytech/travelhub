import { Link } from "react-router-dom";
import {
  FaHeart,
  FaRegHeart,
  FaMapMarkerAlt,
  FaStar,
  FaWifi,
  FaSwimmingPool,
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  addFavorite,
  removeFavorite,
} from "../redux/favoriteSlice";

const HotelCard = ({ hotel }) => {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

  const hotelId = hotel.id || hotel.property_token;

  const isFavorite = favorites.some(
    (item) => (item.id || item.property_token) === hotelId
  );

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(hotelId));
    } else {
      dispatch(addFavorite(hotel));
    }
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">

      {/* Image */}
      <div className="relative overflow-hidden">

        <Link to={`/hotel/${hotelId}`}>
          <img
            src={
              hotel.thumbnail ||
              hotel.main_photo ||
              "https://placehold.co/600x400?text=Hotel"
            }
            alt={hotel.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
          />
        </Link>

        {/* Rating */}
        <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full shadow flex items-center gap-1">

          <FaStar className="text-yellow-500" />

        </div>

        {/* Favorite */}
        <button
          onClick={handleFavorite}
          className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow flex items-center justify-center hover:scale-110 transition"
        >
          {isFavorite ? (
            <FaHeart className="text-red-500 text-lg" />
          ) : (
            <FaRegHeart className="text-gray-600 text-lg" />
          )}
        </button>

      </div>

      {/* Content */}
      <div className="p-6">

        {/* Hotel Name */}
        <Link to={`/hotel/${hotelId}`}>
          <h2 className="text-2xl font-bold hover:text-blue-600 transition line-clamp-1">
            {hotel.name}
          </h2>
        </Link>

        {/* Type */}
        <span className="inline-block mt-2 bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
          {hotel.type || "Luxury Hotel"}
        </span>

        {/* Location */}
        <div className="flex items-center text-gray-500 mt-4">

          <FaMapMarkerAlt className="mr-2 text-blue-500" />

          <span className="line-clamp-1">
            {hotel.address || "Beautiful Destination"}
          </span>

        </div>

        {/* Amenities */}
        <div className="flex gap-3 mt-5">

          <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg text-sm">

            <FaWifi className="text-blue-500" />

            WiFi

          </div>

          <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg text-sm">

            <FaSwimmingPool className="text-cyan-500" />

            Pool

          </div>

        </div>

      </div>

    </div>
  );
};

export default HotelCard;