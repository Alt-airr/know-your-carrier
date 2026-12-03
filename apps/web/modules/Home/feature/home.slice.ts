import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { HealthAPI } from '@/api/health.api';
import type { IGetHealthResponse, TRequestStatus } from '@/types';

export interface IHomeState {
  health: IGetHealthResponse | null;
  status: TRequestStatus;
  isLoading: boolean;
  error: string | null;
}

const initialState: IHomeState = {
  health: null,
  status: 'idle',
  isLoading: false,
  error: null,
};

export const fetchHealth = createAsyncThunk('home/fetchHealth', () => HealthAPI.getHealth());

const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHealth.pending, (state) => {
        state.status = 'loading';
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchHealth.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.isLoading = false;
        state.health = action.payload;
      })
      .addCase(fetchHealth.rejected, (state, action) => {
        state.status = 'failed';
        state.isLoading = false;
        state.error = action.error.message ?? 'unknown';
      });
  },
});

export const homeReducer = homeSlice.reducer;
