import { createSelector } from '@reduxjs/toolkit';

import type { TRootState } from '@/store';

const selectCarrierSearchState = (state: TRootState) => state.carrierSearch;

export const selectSearchIdentifier = createSelector(
  selectCarrierSearchState,
  (state) => state.identifier,
);

export const selectSearchErrorKey = createSelector(
  selectCarrierSearchState,
  (state) => state.errorKey,
);
