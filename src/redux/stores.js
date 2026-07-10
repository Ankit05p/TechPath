import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice.js";
import profileReduce from "./slices/profileSlice.js";
import cartReducer from "./slices/cartSlice.js";
import courseReducer from "./slices/courseSlice.js";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        profile:profileReduce,
        cart:cartReducer,
        course:courseReducer,
    },
});