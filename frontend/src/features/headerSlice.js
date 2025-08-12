import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_HEADER = 'http://15.199.189.8:8010/header_table';

export const fetchHeader = createAsyncThunk('header/fetchHeader', async () => {
  const res = await axios.get(API_HEADER);
  return res.data;
});

const headerSlice = createSlice({
  name: 'header',
  initialState: {
    data: {
      vr_no: '',
      vr_date: '',
      status: 'A',
      ac_name: '',
      ac_amt: 0,
    },
    status: 'idle',
  },
  reducers: {
    setHeaderField: (state, action) => {
      const { field, value } = action.payload;
      state.data[field] = value;
    },
    updateAmount: (state, action) => {
      state.data.ac_amt = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHeader.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchHeader.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (action.payload.length > 0) {
          state.data = action.payload[0];
        }
      })
      .addCase(fetchHeader.rejected, (state) => {
        state.status = 'failed';
      });
  }
});

export const { setHeaderField, updateAmount } = headerSlice.actions;
export default headerSlice.reducer;
