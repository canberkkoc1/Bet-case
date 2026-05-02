import { configureStore } from "@reduxjs/toolkit";
import { bulletinApi } from "../services/bulletinApi";
import betslipReducer from "../feature/betslip/betslipSlice";

export const store = configureStore({
  reducer: {
    [bulletinApi.reducerPath]: bulletinApi.reducer,
    betslip: betslipReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(bulletinApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;