import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getOrderByNumberApi } from '@api';
import { TOrder } from '@utils-types';

type TOrderInfoState = {
  order: TOrder | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: TOrderInfoState = {
  order: null,
  isLoading: false,
  error: null
};

export const fetchOrderByNumber = createAsyncThunk<TOrder, number>(
  'orderInfo/fetchOrderByNumber',
  async (number, { signal }) => {
    const data = await getOrderByNumberApi(number, signal);
    const order = data.orders[0];

    if (!order) {
      throw new Error('Заказ не найден');
    }

    return order;
  }
);

const orderInfoSlice = createSlice({
  name: 'orderInfo',
  initialState,
  reducers: {
    clearOrderInfo: (state) => {
      state.order = null;
      state.error = null;
    }
  },
  selectors: {
    selectOrderInfo: (state) => state.order,
    selectOrderInfoLoading: (state) => state.isLoading,
    selectOrderInfoError: (state) => state.error
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrderByNumber.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderByNumber.fulfilled, (state, action) => {
        state.isLoading = false;
        state.order = action.payload;
      })
      .addCase(fetchOrderByNumber.rejected, (state, action) => {
        state.isLoading = false;
        if (action.error.name === 'AbortError') {
          return;
        }
        state.error = action.error.message || 'Не удалось загрузить заказ';
      });
  }
});

export const { clearOrderInfo } = orderInfoSlice.actions;

export const { selectOrderInfo, selectOrderInfoLoading, selectOrderInfoError } =
  orderInfoSlice.selectors;

export default orderInfoSlice.reducer;
