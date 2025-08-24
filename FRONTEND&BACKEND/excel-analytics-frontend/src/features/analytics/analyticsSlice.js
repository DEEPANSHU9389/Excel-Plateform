import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/apiService';

export const fetchChartData = createAsyncThunk(
  'analytics/fetchChartData',
  async ({ fileId, xAxis, yAxis, chartType }, { rejectWithValue }) => {
    try {
      const response = await api.post('/analytics', {
        fileId,
        xAxis,
        yAxis,
        chartType,
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const analyticsSlice = createSlice({
  name: 'analytics',
  initialState: {
    chartData: null,
    chartType: 'bar',
    status: 'idle',
    error: null,
  },
  reducers: {
    resetAnalytics: state => {
      state.chartData = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchChartData.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchChartData.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.chartData = action.payload;
      })
      .addCase(fetchChartData.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { resetAnalytics } = analyticsSlice.actions;
export default analyticsSlice.reducer;
