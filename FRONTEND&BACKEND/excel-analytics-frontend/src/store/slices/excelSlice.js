import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAnalytics } from '../../services/excelService';

export const loadAnalytics = createAsyncThunk(
  'excel/loadAnalytics',
  async (params, thunkAPI) => {
    try {
      const data = await fetchAnalytics(params);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const excelSlice = createSlice({
  name: 'excel',
  initialState: { analytics: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadAnalytics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.analytics = action.payload;
      })
      .addCase(loadAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default excelSlice.reducer;
