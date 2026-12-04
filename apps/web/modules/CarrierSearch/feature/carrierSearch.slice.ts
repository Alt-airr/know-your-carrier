import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface ICarrierSearchState {
  identifier: string;
  /** A translation key, so the store stays free of user-facing copy. */
  errorKey: string | null;
}

const initialState: ICarrierSearchState = {
  identifier: '',
  errorKey: null,
};

const carrierSearchSlice = createSlice({
  name: 'carrierSearch',
  initialState,
  reducers: {
    identifierChanged: (state, action: PayloadAction<string>) => {
      state.identifier = action.payload;
      state.errorKey = null;
    },
    searchRejected: (state, action: PayloadAction<string>) => {
      state.errorKey = action.payload;
    },
  },
});

export const { identifierChanged, searchRejected } = carrierSearchSlice.actions;

export const carrierSearchReducer = carrierSearchSlice.reducer;
