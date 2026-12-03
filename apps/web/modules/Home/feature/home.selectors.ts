import { createSelector } from '@reduxjs/toolkit';

import type { TRootState } from '@/store';

const selectHomeState = (state: TRootState) => state.home;

export const selectHealth = createSelector(selectHomeState, (state) => state.health);
export const selectHomeIsLoading = createSelector(selectHomeState, (state) => state.isLoading);
export const selectHomeError = createSelector(selectHomeState, (state) => state.error);
