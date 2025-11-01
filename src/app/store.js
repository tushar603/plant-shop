// src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice'; // 1. Import

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer, // 2. Add the cart reducer
  },
});