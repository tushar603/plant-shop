// src/features/cart/cartSlice.js
import { createSlice, createSelector } from '@reduxjs/toolkit';

const initialState = {
  // We use an object (a "map") to store items by their ID
  // This makes it *much* faster to find and update an item
  // e.g., { 'p1': { id: 'p1', ..., quantity: 1 } }
  items: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  // "Reducers" are functions that handle an "action" and update the state.
  // Redux Toolkit lets you "mutate" the state directly here,
  // but it's safely converted to an immutable update under the hood.
  reducers: {
    // This reducer handles the "Add to Cart" button
    addItem: (state, action) => {
      const item = action.payload; // The 'plant' object we passed in
      if (state.items[item.id]) {
        // If it's already in the cart, just increase the quantity
        state.items[item.id].quantity += 1;
      } else {
        // If it's new, add it to the 'items' object with a quantity of 1
        state.items[item.id] = { ...item, quantity: 1 };
      }
    },
    // This reducer handles the "+" button in the cart
    incrementItem: (state, action) => {
      const { id } = action.payload;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      }
    },
    // This reducer handles the "-" button in the cart
    decrementItem: (state, action) => {
      const { id } = action.payload;
      if (state.items[id] && state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
      } else if (state.items[id] && state.items[id].quantity === 1) {
        // If quantity is 1, decrementing should remove the item
        delete state.items[id];
      }
    },
    // This reducer handles the "Delete" button in the cart
    removeItem: (state, action) => {
      const { id } = action.payload;
      if (state.items[id]) {
        delete state.items[id];
      }
    },
  },
});

// "Export" the action creators so our components can use them
export const { addItem, incrementItem, decrementItem, removeItem } = cartSlice.actions;

// --- Selectors ---
// This selector just gets the items as an array instead of an object
export const selectCartItems = (state) => Object.values(state.cart.items);

// This selector checks if a *specific* item is in the cart (for the disabled button)
export const selectItemInCart = (id) => (state) => state.cart.items[id] !== undefined;

// This selector calculates the total *number* of items (e.g., 2 Monsteras + 1 Pothos = 3)
export const selectTotalItems = createSelector(
  selectCartItems,
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

// This selector calculates the total *cost*
export const selectTotalCost = createSelector(
  selectCartItems,
  (items) => items.reduce((total, item) => total + (item.price * item.quantity), 0)
);

export default cartSlice.reducer;