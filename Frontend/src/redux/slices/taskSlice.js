import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

// Fetch all tasks from backend
export const fetchTasks = createAsyncThunk(
    "tasks/fetchTasks",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/tasks");

            return response.data.tasks;

        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message ||
                "Failed to fetch tasks"
            );
        }
    }
);

// Initial State
const initialState = {
    tasks: [],
    isLoading: false,
    error: null
};

// Task Slice
const taskSlice = createSlice({
    name: "tasks",
    initialState,

    reducers: {
        clearTasks: (state) => {
            state.tasks = [];
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder

            // API Request Pending
            .addCase(fetchTasks.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })

            // API Request Successful
            .addCase(fetchTasks.fulfilled, (state, action) => {
                state.isLoading = false;
                state.tasks = action.payload;
            })

            // API Request Failed
            .addCase(fetchTasks.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            });
    }
});

export const { clearTasks } = taskSlice.actions;

export default taskSlice.reducer;
