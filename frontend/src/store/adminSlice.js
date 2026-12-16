import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
import { mapUser } from '../utilities/apiMappers';

const messageFrom = (error) => error.response?.data?.message || error.message;

export const fetchAdminDashboard = createAsyncThunk('admin/fetchDashboard', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/dashboard');
    return data.data;
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const fetchAdminUsers = createAsyncThunk('admin/fetchUsers', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/users');
    return data.data.map(mapUser);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const updateAdminUserStatus = createAsyncThunk('admin/updateUserStatus', async ({ id, isActive }, { rejectWithValue }) => {
  try {
    const { data } = await api.patch(`/admin/users/${id}/status`, { isActive });
    return mapUser(data.data);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState: { stats: null, users: [], loading: false, error: null },
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchAdminDashboard.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminDashboard.fulfilled, (state, action) => { state.stats = action.payload; state.loading = false; })
      .addCase(fetchAdminDashboard.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchAdminUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminUsers.fulfilled, (state, action) => { state.users = action.payload; state.loading = false; })
      .addCase(fetchAdminUsers.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(updateAdminUserStatus.fulfilled, (state, action) => {
        state.users = state.users.map((user) => user.id === action.payload.id ? action.payload : user);
      })
      .addCase(updateAdminUserStatus.rejected, (state, action) => { state.error = action.payload; });
  },
});

export default adminSlice.reducer;
