import { configureStore } from "@reduxjs/toolkit";
import watchReducer from "./watchSlice";

export default configureStore({
  reducer: {
    watch: watchReducer,
  },
});