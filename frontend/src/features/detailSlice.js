import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_DETAIL = 'http://15.199.189.8:8010/detail_table';
const API_ITEM = 'http://15.199.189.8:8010/item_master';

export const fetchItems = createAsyncThunk('detail/fetchItems', async () => {
  const res = await axios.get(API_ITEM);
  return res.data;
});

const detailSlice = createSlice({
  name: 'detail',
  initialState: {
    rows: [],
    items: [],
  },
  reducers: {
    addRow: (state) => {
      state.rows.push({
        sr_no: state.rows.length + 1,
        item_code: '',
        item_name: '',
        qty: 0,
        rate: 0,
        amount: 0
      });
    },
    updateRow: (state, action) => {
      const { index, field, value } = action.payload;
      state.rows[index][field] = value;
      if (field === 'qty' || field === 'rate') {
        const qty = parseFloat(state.rows[index].qty) || 0;
        const rate = parseFloat(state.rows[index].rate) || 0;
        state.rows[index].amount = qty * rate;
      }
    },
    removeRow: (state, action) => {
      state.rows.splice(action.payload, 1);
      state.rows.forEach((row, idx) => {
        row.sr_no = idx + 1;
      });
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      state.items = action.payload;
    });
  }
});

export const { addRow, updateRow, removeRow } = detailSlice.actions;
export default detailSlice.reducer;
