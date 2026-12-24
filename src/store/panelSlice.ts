import { createSlice } from "@reduxjs/toolkit";

export const panelSlice = createSlice({
  name: "panel",
  initialState: {
    open: false,
    activeTab: null as string | null,
  },
  reducers: {},
});

export const panelReducer = panelSlice.reducer;
