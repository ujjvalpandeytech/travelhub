import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getHotels } from "../services/hotelService";

export const fetchHotels = createAsyncThunk(
  "hotels/fetchHotels",
  async (countryCode, { rejectWithValue }) => {
    try {
      const hotels = await getHotels(countryCode);
      return hotels;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch hotels"
      );
    }
  }
);

const hotelSlice = createSlice({
  name: "hotels",

  initialState: {
    hotels: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(fetchHotels.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.loading = false;
        state.hotels = action.payload;
      })

      .addCase(fetchHotels.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch hotels";
      });
  },
});

export default hotelSlice.reducer;