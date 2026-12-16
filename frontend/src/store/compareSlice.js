import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'estatehub_compare_ids';

function loadCompare() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const ids = raw ? JSON.parse(raw) : [];
    return Array.isArray(ids) ? ids.filter((id) => /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) : [];
  } catch {
    return [];
  }
}

function persistCompare(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors
  }
}

const compareSlice = createSlice({
  name: 'compare',
  initialState: {
    ids: loadCompare(),
    limitNotice: '',
  },
  reducers: {
    toggleCompare: (state, action) => {
      const id = action.payload;
      state.limitNotice = '';
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter((item) => item !== id);
      } else if (state.ids.length >= 3) {
        state.limitNotice = 'You can compare up to 3 properties side by side.';
        return;
      } else {
        state.ids.push(id);
      }
      persistCompare(state.ids);
    },
    addToCompare: (state, action) => {
      const id = action.payload;
      state.limitNotice = '';
      if (!state.ids.includes(id)) {
        if (state.ids.length >= 3) {
          state.limitNotice = 'You can compare up to 3 properties side by side.';
          return;
        }
        state.ids.push(id);
        persistCompare(state.ids);
      }
    },
    removeFromCompare: (state, action) => {
      state.ids = state.ids.filter((item) => item !== action.payload);
      state.limitNotice = '';
      persistCompare(state.ids);
    },
    clearCompare: (state) => {
      state.ids = [];
      state.limitNotice = '';
      persistCompare([]);
    },
    dismissLimitNotice: (state) => {
      state.limitNotice = '';
    },
  },
});

export const {
  toggleCompare,
  addToCompare,
  removeFromCompare,
  clearCompare,
  dismissLimitNotice,
} = compareSlice.actions;
export default compareSlice.reducer;
