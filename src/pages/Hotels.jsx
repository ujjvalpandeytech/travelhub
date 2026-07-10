import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchHotels } from "../redux/hotelSlice";

import HotelCard from "../components/HotelCard";
import CountryDropdown from "../components/CountryDropdown";

const Hotels = () => {
  const dispatch = useDispatch();

  const { hotels, loading, error } = useSelector(
    (state) => state.hotels
  );

  const [country, setCountry] = useState("IN");

  useEffect(() => {
    dispatch(fetchHotels(country));
  }, [country, dispatch]);

  return (
     
    <div className="min-h-screen bg-gray-100">

      <CountryDropdown
        country={country}
        setCountry={setCountry}
      />
      <br />
      {loading && (
        <h2 className="text-center text-2xl mt-10">
          Loading Hotels...
        </h2>
      )}

      {error && (
        <h2 className="text-center text-red-500 mt-10">
          {error}
        </h2>
      )}

      <div className="max-w-7xl mx-auto px-5 py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {hotels?.map((hotel) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
          />
        ))}

      </div>

    </div>
  );
};

export default Hotels;