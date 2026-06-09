import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
    name: "auth",
    initialState: {
        loading: false,
        user: null
    },
    reducers: {
        //action
        setLoading: (state, action) => {
            state.loading = action.payload    //ye function ek reducer hai
        },
        setUser: (state, action) => {
            state.user = action.payload
        },
        setSavedJobs: (state, action) => {
            if (state.user) {
                state.user.savedJobs = action.payload
            }
        }
    }
})

export const { setLoading, setUser,setSavedJobs } = authSlice.actions
export default authSlice.reducer;