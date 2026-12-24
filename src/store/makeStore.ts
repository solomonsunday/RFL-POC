import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./apiSlice";
import { conversationReducer } from "./conversationSlice";
import { panelReducer } from "./panelSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      [apiSlice.reducerPath]: apiSlice.reducer,
      conversation: conversationReducer,
      panel: panelReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(apiSlice.middleware),
  });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
