import { createSlice, } from "@reduxjs/toolkit";

const initialState = {
    organizations:[],
    currentOrganization:null,
    isLoading:false,
    error:null
};

const organizationSlice = createSlice({
    name:"organization",
    initialState,
    reducers:{
        setOrganizations:(state,action)=>{
            state.organizations = action.payload;
        },
        setCurrentOrganization:(state,action)=>{
            state.currentOrganization = action.payload;

        },
        clearCurrentOrganization:(state)=>{
            state.currentOrganization = null;
        },
        clearOrganization:(state)=>{
            state.organizations = [];
            state.currentOrganization = null;
        }
    }
});
export const {
    setOrganizations,
    setCurrentOrganization,
    clearCurrentOrganization,
    clearOrganization
} = organizationSlice.actions;
export default organizationSlice.reducer;