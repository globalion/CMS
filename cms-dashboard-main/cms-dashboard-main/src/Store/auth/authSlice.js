// src/store/slices/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    id: null,
    email: null,
    role: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            const { id, role, email } = action.payload;
            state.id = id;
            state.email = email;
            state.role = role;
            state.isAuthenticated = true;
        },
        logout: (state) => {
            state.id = null;
            state.email = null;
            state.role = null;
            state.isAuthenticated = false;
        },
    },
})

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
