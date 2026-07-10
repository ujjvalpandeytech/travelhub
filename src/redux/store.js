import { configureStore } from "@reduxjs/toolkit";
import favoriteReducer from "./favoriteSlice";
import hotelReducer from "./hotelSlice";
import blogReducer from "./blogSlice";

export const store = configureStore({
  reducer: {
    favorites: favoriteReducer,
    hotels: hotelReducer,
     blogs: blogReducer,
  },
});

