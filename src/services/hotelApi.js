import axios from "axios";

const hotelApi = axios.create({
  baseURL: import.meta.env.VITE_LITEAPI_BASE_URL,
  headers: {
    "X-API-Key": import.meta.env.VITE_LITEAPI_KEY,
    Accept: "application/json",
  },
});

// console.log("Base URL:", import.meta.env.VITE_LITEAPI_BASE_URL);
// console.log("API Key:", import.meta.env.VITE_LITEAPI_KEY);

export default hotelApi;