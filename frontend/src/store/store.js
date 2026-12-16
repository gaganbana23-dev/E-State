import { configureStore } from '@reduxjs/toolkit';
import propertiesReducer from './propertiesSlice';
import wishlistReducer from './wishlistSlice';
import compareReducer from './compareSlice';
import authReducer from './authSlice';
import inquiriesReducer from './inquiriesSlice';
import adminReducer from './adminSlice';

export const store = configureStore({
  reducer: {
    properties: propertiesReducer,
    wishlist: wishlistReducer,
    compare: compareReducer,
    auth: authReducer,
    inquiries: inquiriesReducer,
    admin: adminReducer,
  },
});
