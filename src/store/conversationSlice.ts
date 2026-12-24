import { createSlice } from "@reduxjs/toolkit";

export const conversationSlice = createSlice({
  name: "conversation",
  initialState: {
    messageCount: 0,
    streamStatus: "idle" as "idle" | "streaming" | "stopped",
  },
  reducers: {},
});

export const conversationReducer = conversationSlice.reducer;
