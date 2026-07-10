import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import {
  addFavorite,
  removeFavorite,
} from "../redux/favoriteSlice";

const HotelDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const hotels = useSelector((state) => state.hotels.hotels);

  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

  const hotel = hotels.find(
    (item) => String(item.id) === String(id)
  );

  if (!hotel) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h2 className="text-3xl font-bold">
          Hotel Not Found
        </h2>
      </div>
    );
  }

  const isFavorite = favorites.some(
    (item) => item.id === hotel.id
  );

  const handleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(hotel.id));
    } else {
      dispatch(addFavorite(hotel));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-10">
      <div className="bg-white shadow-xl rounded-2xl p-8">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div>

            <h1 className="text-4xl font-bold text-gray-800">
              {hotel.name}
            </h1>
            <p className="text-gray-500 mt-4 text-lg">
              📍 {hotel.address || hotel.city || hotel.country || "Location not available"}
            </p>
            <h2 className="text-2xl font-bold text-blue-600 mt-6">
              ⭐ {hotel.rating || "N/A"}
            </h2>

            <div className="mt-8">
              <h3 className="text-2xl font-semibold mb-3">
                About
              </h3>

              <p className="text-gray-600 leading-8">
                {hotel.hotelDescription
                  ? hotel.hotelDescription.replace(/<[^>]*>/g, "").substring(0, 220) + "..."
                  : "Experience a comfortable stay with modern amenities, spacious rooms and excellent hospitality in a prime location."}
              </p>
            </div>

            {/* Favorite Button */}

            <button
              onClick={handleFavorite}
              className={`mt-8 px-6 py-3 rounded-xl font-semibold flex items-center gap-3 transition ${
                isFavorite
                  ? "bg-red-500 hover:bg-red-600 text-white"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              {isFavorite ? (
                <>
                  <FaHeart />
                  Remove Favorite
                </>
              ) : (
                <>
                  <FaRegHeart />
                  Add to Favorites
                </>
              )}
            </button>

          </div>

          {/* Right Side */}

          <div className="flex justify-center">

            <img
              src={
                hotel.main_photo ||
                hotel.thumbnail ||
                "https://placehold.co/600x400?text=Hotel"
              }
              alt={hotel.name}
              className="w-full max-w-md h-80 object-cover rounded-2xl shadow-lg"
            />

          </div>

        </div>

      </div>
    </div>
  );
};

export default HotelDetails;