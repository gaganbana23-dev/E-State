import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
import { mapProperty } from '../utilities/apiMappers';

const messageFrom = (error) => error.response?.data?.message || error.message;

export const fetchWishlist = createAsyncThunk('wishlist/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/wishlist');
    const properties = data.data.properties.map(mapProperty);
    return { properties, ids: properties.map((property) => property.id) };
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const addToWishlist = createAsyncThunk('wishlist/add', async (propertyId, { rejectWithValue }) => {
  try {
    const { data } = await api.post(`/wishlist/${propertyId}`);
    const properties = data.data.properties.map(mapProperty);
    return { properties, ids: properties.map((property) => property.id) };
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const removeFromWishlist = createAsyncThunk('wishlist/remove', async (propertyId, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/wishlist/${propertyId}`);
    const properties = data.data.properties.map(mapProperty);
    return { properties, ids: properties.map((property) => property.id) };
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const toggleWishlist = createAsyncThunk('wishlist/toggle', async (propertyId, { getState, dispatch }) => {
  const isSaved = getState().wishlist.ids.includes(propertyId);
  return dispatch(isSaved ? removeFromWishlist(propertyId) : addToWishlist(propertyId)).unwrap();
});

export const clearWishlist = createAsyncThunk('wishlist/clear', async (_, { getState, dispatch, rejectWithValue }) => {
  try {
    for (const id of getState().wishlist.ids) await dispatch(removeFromWishlist(id)).unwrap();
    return { ids: [], properties: [] };
  } catch (error) {
    return rejectWithValue(error);
  }
});

const initialState = { ids: [], properties: [], loading: false, error: null };

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    resetWishlist(state) {
      state.ids = [];
      state.properties = [];
      state.error = null;
    },
  },
  extraReducers(builder) {
    const applyWishlist = (state, action) => {
      state.ids = action.payload.ids;
      state.properties = action.payload.properties;
      state.loading = false;
      state.error = null;
    };
    builder
      .addCase(fetchWishlist.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchWishlist.fulfilled, applyWishlist)
      .addCase(fetchWishlist.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(addToWishlist.fulfilled, applyWishlist)
      .addCase(addToWishlist.rejected, (state, action) => { state.error = action.payload; })
      .addCase(removeFromWishlist.fulfilled, applyWishlist)
      .addCase(removeFromWishlist.rejected, (state, action) => { state.error = action.payload; })
      .addCase(clearWishlist.fulfilled, applyWishlist)
      .addCase(clearWishlist.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { resetWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
