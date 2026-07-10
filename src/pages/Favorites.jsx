import { useSelector } from "react-redux";
import HotelCard from "../components/HotelCard";

const Favorites = () => {
  const favorites = useSelector(
    (state) => state.favorites.favorites
  );

  return (
    <div className="max-w-7xl mx-auto py-10 px-5">

      <h1 className="text-3xl font-bold mb-8">
        My Favorites
      </h1>

      {favorites.length === 0 ? (
        <h2>No favorite hotels yet.</h2>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {favorites.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
            />
          ))}

        </div>
      )}

    </div>
  );
};

export default Favorites;