import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../services/api';
import { mapProperty } from '../utilities/apiMappers';

const messageFrom = (error) => error.response?.data?.message || error.message;

function makePropertyBody(values) {
  if (values instanceof FormData) return values;
  const body = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null || key === 'id') return;
    if (key === 'images' && Array.isArray(value)) {
      value.forEach((file) => file instanceof File && body.append('images', file));
    } else if (Array.isArray(value)) {
      body.append(key, JSON.stringify(value));
    } else {
      body.append(key, String(value));
    }
  });
  return body;
}

export const fetchProperties = createAsyncThunk('properties/fetch', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/properties', { params });
    return { ...data, data: data.data.map(mapProperty) };
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const fetchPublicPropertySummary = createAsyncThunk('properties/fetchSummary', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/properties/summary');
    return data.data;
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const fetchPopularLocations = createAsyncThunk('properties/fetchLocations', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/properties/locations');
    return data.data;
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const fetchPropertyById = createAsyncThunk('properties/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/properties/${id}`);
    return mapProperty(data.data);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const fetchOwnerProperties = createAsyncThunk('properties/fetchOwner', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/properties', {
      params: { owner: 'me', status: 'all', page: 1, limit: 50, sort: 'newest' },
    });
    return data.data.map(mapProperty);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const fetchAdminProperties = createAsyncThunk('properties/fetchAdmin', async (params = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/admin/properties', { params });
    return data.data.map(mapProperty);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const createProperty = createAsyncThunk('properties/create', async (values, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/properties', makePropertyBody(values));
    return mapProperty(data.data);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const updateProperty = createAsyncThunk('properties/update', async ({ id, updates }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/properties/${id}`, makePropertyBody(updates));
    return mapProperty(data.data);
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

export const deleteProperty = createAsyncThunk('properties/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/properties/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(messageFrom(error));
  }
});

const initialState = {
  items: [],
  ownerItems: [],
  adminItems: [],
  total: 0,
  page: 1,
  totalPages: 0,
  current: null,
  loading: false,
  saving: false,
  error: null,
  summary: null,
  locations: [],
};

const propertiesSlice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    clearPropertyError(state) {
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchProperties.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.items = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.totalPages = action.payload.totalPages;
        state.loading = false;
      })
      .addCase(fetchProperties.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchPublicPropertySummary.fulfilled, (state, action) => { state.summary = action.payload; })
      .addCase(fetchPopularLocations.fulfilled, (state, action) => { state.locations = action.payload; })
      .addCase(fetchPropertyById.fulfilled, (state, action) => {
        state.current = action.payload;
        state.loading = false;
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index >= 0) state.items[index] = action.payload;
        else state.items.push(action.payload);
      })
      .addCase(fetchPropertyById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchPropertyById.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchOwnerProperties.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchOwnerProperties.fulfilled, (state, action) => { state.ownerItems = action.payload; state.loading = false; })
      .addCase(fetchOwnerProperties.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchAdminProperties.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchAdminProperties.fulfilled, (state, action) => { state.adminItems = action.payload; state.loading = false; })
      .addCase(fetchAdminProperties.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createProperty.pending, (state) => { state.saving = true; state.error = null; })
      .addCase(createProperty.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.ownerItems.unshift(action.payload);
        state.saving = false;
      })
      .addCase(createProperty.rejected, (state, action) => { state.saving = false; state.error = action.payload; })
      .addCase(updateProperty.pending, (state) => { state.saving = true; state.error = null; })
      .addCase(updateProperty.fulfilled, (state, action) => {
        state.items = state.items.map((item) => item.id === action.payload.id ? action.payload : item);
        state.ownerItems = state.ownerItems.map((item) => item.id === action.payload.id ? action.payload : item);
        state.adminItems = state.adminItems.map((item) => item.id === action.payload.id ? action.payload : item);
        state.current = action.payload;
        state.saving = false;
      })
      .addCase(updateProperty.rejected, (state, action) => { state.saving = false; state.error = action.payload; })
      .addCase(deleteProperty.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.ownerItems = state.ownerItems.filter((item) => item.id !== action.payload);
        state.adminItems = state.adminItems.filter((item) => item.id !== action.payload);
        if (state.current?.id === action.payload) state.current = null;
      })
      .addCase(deleteProperty.rejected, (state, action) => { state.error = action.payload; });
  },
});

export const { clearPropertyError } = propertiesSlice.actions;
export default propertiesSlice.reducer;
