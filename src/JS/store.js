import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "../Features/tasksSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});