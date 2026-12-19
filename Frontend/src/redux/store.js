import {configureStore} from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice"
import organizationReducer from "./slices/organizationSlice";
const store = configureStore({
    reducer:{
        auth:authReducer,
        organization:organizationReducer
    }

});
export default  store;