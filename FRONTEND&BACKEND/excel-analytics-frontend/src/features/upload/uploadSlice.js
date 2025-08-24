import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/apiService';

export const uploadFile = createAsyncThunk(
  'upload/uploadFile',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const uploadSlice = createSlice({
  name: 'upload',
  initialState: {
    fileId: null,
    columns: [],
    status: 'idle',
    error: null,
  },
  reducers: {
    resetUpload: state => {
      state.fileId = null;
      state.columns = [];
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(uploadFile.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(uploadFile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.fileId = action.payload.fileId;
        state.columns = action.payload.columns;
      })
      .addCase(uploadFile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const { resetUpload } = uploadSlice.actions;
export default uploadSlice.reducer;
