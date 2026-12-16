import { configureStore } from "@reduxjs/toolkit";
import reducer from "./reducer";

const store = configureStore({
  reducer,
  devTools: import.meta.env.DEV,
});

export default store;
