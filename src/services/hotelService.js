import hotelApi from "./hotelApi";

export const getHotels = async (countryCode = "IN") => {
  const response = await hotelApi.get("/data/hotels", {
    params: {
      countryCode,
      limit: 12,
    },
  });

  return response.data.data;
};

export const getHotelDetails = async (hotelId) => {
  const response = await hotelApi.get("/data/hotel", {
    params: {
      hotelId,
    },
  });

  return response.data.data;
};