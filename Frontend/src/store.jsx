import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './ReduxStore/cartSlice'
import filterReducer from "./ReduxStore/filterSlice"

export const store = configureStore({
    reducer: {
        cart : cartReducer,
        filters : filterReducer
    }
})