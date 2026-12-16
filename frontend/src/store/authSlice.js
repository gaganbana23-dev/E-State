import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
import { mapUser } from '../utilities/apiMappers';

const messageFrom = (error) => error.response?.data?.message || error.message;

export const fetchCurrentUser = createAsyncThunk('auth/fetchCurrentUser', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/auth/me');
    return mapUser(data.user);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const loginUser = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/login', credentials);
    return mapUser(data.user);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const registerUser = createAsyncThunk('auth/register', async (details, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/auth/register', details);
    return mapUser(data.user);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const logoutUser = createAsyncThunk('auth/logout', async (_, { rejectWithValue }) => {
  try {
    await api.post('/auth/logout');
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, initializing: true, loading: false, error: null },
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.initializing = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.initializing = false;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.user = null;
        state.initializing = false;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.initializing = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
        state.initializing = false;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.user = null;
        state.error = action.payload || action.error.message;
      });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
