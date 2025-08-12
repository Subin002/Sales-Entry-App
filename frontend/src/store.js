import { configureStore } from '@reduxjs/toolkit';
import headerReducer from './features/headerSlice';
import detailReducer from './features/detailSlice';

export const store = configureStore({
  reducer: {
    header: headerReducer,
    detail: detailReducer
  },
});

export default store;
