import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "watch",
  initialState: { list: [] },
  reducers: {
    addToWatch: (state, action) => {
      state.list.push(action.payload);
    },
  },
});

export const { addToWatch } = slice.actions;
export default slice.reducer;