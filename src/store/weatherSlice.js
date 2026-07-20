import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  selectedCity: ''
};

export const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    setCity: (state, action) => {
      state.selectedCity = action.payload;
    },
    clearCity: (state) => {
      state.selectedCity = '';
    }
  }
});

export const { setCity, clearCity } = weatherSlice.actions;

export default weatherSlice.reducer;
