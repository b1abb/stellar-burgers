import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getFeedsApi } from '@api';
import { TOrdersData } from '@utils-types';

type TFeedState = TOrdersData & {
  isLoading: boolean;
  error: string | null;
};

const initialState: TFeedState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null
};

export const fetchFeeds = createAsyncThunk<TOrdersData, void>(
  'feed/fetchFeeds',
  async (_, { signal }) => getFeedsApi(signal)
);

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {},
  selectors: {
    selectFeed: (state) => state,
    selectFeedOrders: (state) => state.orders,
    selectFeedLoading: (state) => state.isLoading,
    selectFeedError: (state) => state.error,
    selectFeedOrderByNumber: (state, number: number) =>
      state.orders.find((order) => order.number === number)
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeeds.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchFeeds.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.orders;
        state.total = action.payload.total;
        state.totalToday = action.payload.totalToday;
      })
      .addCase(fetchFeeds.rejected, (state, action) => {
        state.isLoading = false;
        if (action.error.name === 'AbortError') {
          return;
        }
        state.error =
          action.error.message || 'Не удалось загрузить ленту заказов';
      });
  }
});

export const {
  selectFeed,
  selectFeedOrders,
  selectFeedLoading,
  selectFeedError,
  selectFeedOrderByNumber
} = feedSlice.selectors;

export default feedSlice.reducer;
