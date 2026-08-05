import { configureStore } from '@reduxjs/toolkit';
import weatherReducer from './weatherSlice';
import { weatherApi } from './weatherApi';
import postsLocalReducer from './postsLocalSlice';

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    [weatherApi.reducerPath]: weatherApi.reducer,
    postsLocal: postsLocalReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(weatherApi.middleware),
});
