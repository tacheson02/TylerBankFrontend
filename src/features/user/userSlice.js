import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../api/api";
/* userSlice file serves as the main point for user related data and states
 * Including user information, status of API calls, logic for updating data
 * Acts as bridge between components and API layer
 */

// Defines the initial state for the user slice to idle
const initialState = {
    user: JSON.parse(sessionStorage.getItem('user')),
    status: 'IDLE'
}

/* Logic for registering a user
 * Uses asyncThunk to handle the api call at "user/register" and passes in async userDetails
 * If the API call returns error then it will log that message, otherwise it returns the data from the API call
 */
export const registerUser = createAsyncThunk("user/register", async (userDetails) => {
    try {
            const {data, error} = await api.post("user/register", userDetails);
            if (error) throw error;
            return data
        } catch(err) {
            console.log(err.message)
            throw err;
        }
    }
)

/* Logic for authenticating a user
 * Uses asyncThunk to handle the api call at "user/auth" and passes in async userDetails
 * If the API call returns error then it will log that message, otherwise it returns the data from the API call
 */

export const authenticateUser = createAsyncThunk("user/authenticate", async (userDetails) => {
    try {
        const {data, error, headers} = await api.post("user/auth", userDetails);
        if (error) throw error;
        const { authorization } = headers
        sessionStorage.setItem('access_token', authorization)
        console.log(`authorization header: ${JSON.stringify(headers)}`)
        console.log(`JWT token value ${authorization}`)
        sessionStorage.setItem('user', JSON.stringify(data))
        return data;
    } catch(err) {
        console.log(err.message)
        throw err;
    }
})

/* Handles the state, reducers and actions for the user feature
 * 'reducers' handles synchronous actions, sets them to idle
 * 'extraReducers' handles asynchronous actions, sets them to pending, success, or error
 */
export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        resetStatus: (state) => {
            state.status = 'IDLE'
        }
    },
    extraReducers (builder) {
        builder.addCase(registerUser.pending, (state) => {
            state.status = 'PENDING'
        })
        builder.addCase(registerUser.fulfilled, (state, action) => {
            state.status = 'SUCCESS'
            state.user = action.payload
        })
        builder.addCase(registerUser.rejected, (state, action) => {
            state.status = 'FAILED'
        })
        builder.addCase(authenticateUser.pending, (state) => {
            state.status = 'PENDING'
        })
        builder.addCase(authenticateUser.fulfilled, (state, action) => {
            state.status = 'SUCCESS'
            state.user = action.payload
        })
        builder.addCase(authenticateUser.rejected, (state, action) => {
            state.status = 'FAILED'
        })
    }
})

// Allows status to be reset
export const { resetStatus } = userSlice.actions
// Exports the user
export const fetchUser = (state) => state.user.user
// Exports the user API status
export const fetchUserStatus = (state) => state.user.status
//Exports the reducer to be used in Redux store
export default userSlice.reducer;