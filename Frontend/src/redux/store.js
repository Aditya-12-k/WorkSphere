import {configureStore} from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice"
import organizationReducer from "./slices/organizationSlice";
import taskReducer from "./slices/taskSlice";


const store = configureStore({
    reducer:{
        auth:authReducer,
        organization:organizationReducer,
        task:taskReducer
    }

});
export default  store;