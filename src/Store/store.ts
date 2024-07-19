import { configureStore, ThunkAction, Action } from "@reduxjs/toolkit";
import accessSlice from './access.store'



/**
 * Register all store module.
 */
export const store = configureStore({
  reducer: {
   accessSlice
   
  },
});

//Export Types
export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof store.getState>;

export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;