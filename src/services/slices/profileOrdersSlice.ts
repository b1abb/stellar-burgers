import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getOrdersApi } from '@api';
import { TOrder } from '@utils-types';

type TProfileOrdersState = {
  orders: TOrder[];
  isLoading: boolean;
  error: string | null;
};

const initialState: TProfileOrdersState = {
  orders: [],
  isLoading: false,
  error: null
};

export const fetchProfileOrders = createAsyncThunk<TOrder[], void>(
  'profileOrders/fetchProfileOrders',
  async (_, { signal }) => getOrdersApi(signal)
);

const profileOrdersSlice = createSlice({
  name: 'profileOrders',
  initialState,
  reducers: {
    clearProfileOrders: (state) => {
      state.orders = [];
      state.error = null;
    }
  },
  selectors: {
    selectProfileOrders: (state) => state.orders,
    selectProfileOrdersLoading: (state) => state.isLoading,
    selectProfileOrdersError: (state) => state.error,
    selectProfileOrderByNumber: (state, number: number) =>
      state.orders.find((order) => order.number === number)
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfileOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProfileOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload;
      })
      .addCase(fetchProfileOrders.rejected, (state, action) => {
        state.isLoading = false;
        if (action.error.name === 'AbortError') {
          return;
        }
        state.error =
          action.error.message || 'Не удалось загрузить историю заказов';
      });
  }
});

export const { clearProfileOrders } = profileOrdersSlice.actions;

export const {
  selectProfileOrders,
  selectProfileOrdersLoading,
  selectProfileOrdersError,
  selectProfileOrderByNumber
} = profileOrdersSlice.selectors;

export default profileOrdersSlice.reducer;
