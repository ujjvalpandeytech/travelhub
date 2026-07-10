import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  favorites: JSON.parse(localStorage.getItem("favorites")) || [],
};

const favoriteSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.favorites.find(
        (hotel) => hotel.id === action.payload.id
      );

      if (!exists) {
        state.favorites.push(action.payload);

        localStorage.setItem(
          "favorites",
          JSON.stringify(state.favorites)
        );
      }
    },

    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        (hotel) => hotel.id !== action.payload
      );

      localStorage.setItem(
        "favorites",
        JSON.stringify(state.favorites)
      );
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
} = favoriteSlice.actions;

export default favoriteSlice.reducer;