import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: {},
  totalCount: 0,
  totalPrice: 0,
};

const recalc = (state) => {
  let totalCount = 0, totalPrice = 0;
  Object.values(state.items).forEach(({ product, qty }) => {
    totalCount += qty;
    totalPrice += product.price * qty;
  });
  state.totalCount = totalCount;
  state.totalPrice = Number(totalPrice.toFixed(2));
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const id = product.id;
      if (!state.items[id]) state.items[id] = { product, qty: 1 };
      else state.items[id].qty += 1;
      recalc(state);
    },
    incrementItem(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
      recalc(state);
    },
    decrementItem(state, action) {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) delete state.items[id];
      }
      recalc(state);
    },
    deleteItem(state, action) {
      const id = action.payload;
      delete state.items[id];
      recalc(state);
    }
  }
});

export const { addToCart, incrementItem, decrementItem, deleteItem } = cartSlice.actions;
export default cartSlice.reducer;
