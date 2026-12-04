import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';

import { carrierSearchReducer } from '@/modules/CarrierSearch/feature';
import { homeReducer } from '@/modules/Home/feature';

const rootReducer = combineReducers({
  home: homeReducer,
  carrierSearch: carrierSearchReducer,
});

export type TRootState = ReturnType<typeof rootReducer>;

export const makeStore = (preloadedState?: Partial<TRootState>) =>
  configureStore({
    reducer: rootReducer,
    preloadedState,
  });

export const store = makeStore();

export type TAppDispatch = typeof store.dispatch;

export const useAppDispatch: () => TAppDispatch = useDispatch;
export const useAppState: TypedUseSelectorHook<TRootState> = useSelector;
