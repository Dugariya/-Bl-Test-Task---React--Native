import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [], // { id, title, price, thumbnail, qty }
  },
  reducers: {
    addToCart(state, action) {
      const item = state.items.find(
        i => i.id === action.payload.id
      );

      if (item) {
        item.qty += 1;
      } else {
        state.items.push({
          ...action.payload,
          qty: 1,
        });
      }
    },

    incrementQty(state, action) {
      const item = state.items.find(
        i => i.id === action.payload
      );
      if (item) {
        item.qty += 1;
      }
    },

    decrementQty(state, action) {
      const item = state.items.find(
        i => i.id === action.payload
      );

      if (item) {
        if (item.qty > 1) {
          item.qty -= 1;
        } else {
          state.items = state.items.filter(
            i => i.id !== action.payload
          );
        }
      }
    },

    removeFromCart(state, action) {
      state.items = state.items.filter(
        i => i.id !== action.payload
      );
    },

    clearCart(state) {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  incrementQty,
  decrementQty,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
