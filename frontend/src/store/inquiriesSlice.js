import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
import { mapInquiry } from '../utilities/apiMappers';

const messageFrom = (error) => error.response?.data?.message || error.message;

function createListThunk(type, path) {
  return createAsyncThunk(type, async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get(path);
      return data.data.map(mapInquiry);
    } catch (error) {
      return rejectWithValue(messageFrom(error));
    }
  });
}

export const fetchBuyerInquiries = createListThunk('inquiries/fetchBuyer', '/inquiries/buyer');
export const fetchOwnerInquiries = createListThunk('inquiries/fetchOwner', '/inquiries/owner');
export const fetchAdminInquiries = createListThunk('inquiries/fetchAdmin', '/admin/inquiries');

export const createInquiry = createAsyncThunk('inquiries/create', async (values, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/inquiries', values);
    return mapInquiry(data.data);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const updateInquiryStatus = createAsyncThunk('inquiries/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/inquiries/${id}/status`, { status });
    return mapInquiry(data.data);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

const initialState = {
  items: [],
  buyerItems: [],
  ownerItems: [],
  adminItems: [],
  loading: false,
  saving: false,
  error: null,
};

const inquiriesSlice = createSlice({
  name: 'inquiries',
  initialState,
  reducers: {
    resetInquiries(state) {
      state.items = [];
      state.buyerItems = [];
      state.ownerItems = [];
      state.adminItems = [];
    },
  },
  extraReducers(builder) {
    const lists = [
      [fetchBuyerInquiries, 'buyerItems'],
      [fetchOwnerInquiries, 'ownerItems'],
      [fetchAdminInquiries, 'adminItems'],
    ];
    lists.forEach(([thunk, key]) => {
      builder
        .addCase(thunk.pending, (state) => { state.loading = true; state.error = null; })
        .addCase(thunk.fulfilled, (state, action) => {
          state[key] = action.payload;
          state.items = action.payload;
          state.loading = false;
        })
        .addCase(thunk.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    });
    builder
      .addCase(createInquiry.pending, (state) => { state.saving = true; state.error = null; })
      .addCase(createInquiry.fulfilled, (state, action) => {
        state.buyerItems.unshift(action.payload);
        state.items = state.buyerItems;
        state.saving = false;
      })
      .addCase(createInquiry.rejected, (state, action) => { state.saving = false; state.error = action.payload; })
      .addCase(updateInquiryStatus.fulfilled, (state, action) => {
        const update = (items) => items.map((item) => item.id === action.payload.id ? action.payload : item);
        state.items = update(state.items);
        state.ownerItems = update(state.ownerItems);
        state.adminItems = update(state.adminItems);
      })
      .addCase(updateInquiryStatus.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { resetInquiries } = inquiriesSlice.actions;
export default inquiriesSlice.reducer;
