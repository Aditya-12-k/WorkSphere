import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const initialState = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    isAuthChecked: false,
    error: null,
};

// Login API
export const loginUser = createAsyncThunk(
    "auth/login",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await api.post("/auth/login", userData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Login failed"
            );
        }
    }
);

// Initialize Authentication
export const initializeAuth = createAsyncThunk(
    "auth/initialize",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/auth/me");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Authentication failed"
            );
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,

    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            state.isLoading = false;
            state.error = null;
            state.isAuthChecked = true;
        },

        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isLoading = false;
            state.error = null;
            state.isAuthChecked = true;
        },

        setLoading: (state, action) => {
            state.isLoading = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder

            // Login Pending
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })

            // Login Success
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.isAuthenticated = true;
                state.isAuthChecked = true;
                state.error = null;
            })

            // Login Failed
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })

            // Initialize Authentication Pending
            .addCase(initializeAuth.pending, (state) => {
                state.isLoading = true;
            })

            // Initialize Authentication Success
            .addCase(initializeAuth.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.isAuthenticated = true;
                state.isAuthChecked = true;
                state.error = null;
            })

            // Initialize Authentication Failed
            .addCase(initializeAuth.rejected, (state) => {
                state.isLoading = false;
                state.user = null;
                state.isAuthenticated = false;
                state.isAuthChecked = true;
            });
    }
});

export const { loginSuccess, logout, setLoading } = authSlice.actions;

export default authSlice.reducer;