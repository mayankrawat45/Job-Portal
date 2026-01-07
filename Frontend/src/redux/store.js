import { configureStore } from "@reduxjs/toolkit";
import authSlice from "../redux/slice/authSlice";
const store=configureStore({
    reducer:{
        auth :authSlice
    }
})

export default store;