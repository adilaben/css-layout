import { configureStore } from "@reduxjs/toolkit";
import flexReducer from "./flex/flexSlice";
import gridReducer from "./grid/gridSlice";

export const store = configureStore({
  reducer: {
    flex: flexReducer,
    grid: gridReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
