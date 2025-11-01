// src/features/products/productsSlice.js
import { createSlice } from '@reduxjs/toolkit';

// src/features/products/productsSlice.js

const initialState = {
  items: [
    // Category: Leafy Greens
    { id: 'p1', name: 'Monstera', price: 25, thumbnail: '/images/monstera.jpg', category: 'Leafy Greens' },
    { id: 'p2', name: 'Pothos', price: 18, thumbnail: '/images/pothos.jpg', category: 'Leafy Greens' },
    // Category: Succulents
    { id: 'p3', name: 'Echeveria', price: 12, thumbnail: '/images/echeveria.jpg', category: 'Succulents' },
    { id: 'p4', name: 'Jade Plant', price: 15, thumbnail: '/images/jade.jpg', category: 'Succulents' },
    // Category: Flowering
    { id: 'p5', name: 'Peace Lily', price: 30, thumbnail: '/images/peace-lily.jpg', category: 'Flowering' },
    { id: 'p6', name: 'Orchid', price: 45, thumbnail: '/images/orchid.jpg', category: 'Flowering' },
  ],
};

// ... rest of the file
const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // We don't need any actions here since this data is static
  },
});

// A "selector" is a function that reads a piece of state from the store
export const selectAllProducts = (state) => state.products.items;

export default productsSlice.reducer;