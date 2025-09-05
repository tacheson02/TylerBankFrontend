import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../api/api";
import {userSlice} from "../user/userSlice";
import us from '../../img/us.png';
import cn from '../../img/us.png';
import eu from '../../img/us.png';
import gb from '../../img/us.png';
import ind from '../../img/us.png';
import jp from '../../img/us.png';
import cd from '../../img/us.png';


const initialState = {
    accountList: [],
    status: 'IDLE',
};

const token = sessionStorage.getItem('access_token');

export const createAccount = createAsyncThunk('account/createAccount', async (accountData) => {
    try {
        const response = await api.post('/accounts', accountData, {Authorization: token})
        return response.data;
    } catch (error) {
        console.log(`Error occurred ${error.message}`);
    }
});

export const getAccounts = createAsyncThunk('account/getAccounts', async () => {
    try{
        console.log(`Token: ${token}`)
        const response = await api.get('/accounts', {Authorization: token})
        return response.data;
    } catch (error) {
        console.log(`Error occurred ${error.message}`);
    }
})

const accountSlice = createSlice({
    name: 'account',
    initialState,
    reducers: {
        resetAccountState: (state) => {
            state.account = null;
            state.status = 'IDLE';
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(createAccount.pending, (state) => {
            state.status = 'PENDING';
        })
        builder.addCase(createAccount.fulfilled, (state, action) => {
            state.status = 'SUCCESS';
            state.accountList.push(action.payload);
        })
        builder.addCase(createAccount.rejected, (state, action) => {
            state.status = 'FAILED';
            state.error = action.payload;
        })
        builder.addCase(getAccounts.pending, (state) => {
            state.status = 'PENDING';
        })
        builder.addCase(getAccounts.fulfilled, (state, action) => {
            state.status = 'SUCCESS';
            const accountPayload = Array.isArray(action.payload) ? action.payload : [];
            state.accountList = accountPayload.map(acc => {
                let flag = us
                if (acc.code === 'USD') flag = us
                if (acc.code === 'EUR') flag = eu
                if (acc.code === 'GBP') flag = gb
                if (acc.code === 'JPY') flag = jp
                if (acc.code === 'INR') flag = ind
                if (acc.code === 'CAD') flag = cd
                if (acc.code === 'CNY') flag = cn
                return {...acc, flag}
            });
        })
        builder.addCase(getAccounts.rejected, (state, action) => {
            state.status = 'FAILED';
            state.error = action.payload;
        })
    }
});

export const { resetAccountState } = accountSlice.actions;

export const fetchAccountList = (state) => state.account.accountList;
export const fetchAccountStatus = (state) => state.account.status;

export default accountSlice.reducer;