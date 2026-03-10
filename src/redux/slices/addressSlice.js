import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api";

export const createAddress = createAsyncThunk(
  "address/createAddress",
  async (addressData, thunkAPI) => {
    try {
      const response = await api.post("/addresses/", addressData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Error al guardar dirección"
      );
    }
  }
);

const addressSlice = createSlice({
  name: "address",
  initialState: {
    currentAddress: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createAddress.pending, (state) => {
        state.status = "loading";
      })
      .addCase(createAddress.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.currentAddress = action.payload;
      })
      .addCase(createAddress.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default addressSlice.reducer;