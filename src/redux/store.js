import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
// counterReducer is taken from export default counterSlice.reducer; from './counterSlice

const store = configureStore({
  reducer: {
    counter: counterReducer, // counter=name or key
  },
});
export default store;
