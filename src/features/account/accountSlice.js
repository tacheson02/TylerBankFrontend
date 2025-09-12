import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../api/api";
import {userSlice} from "../user/userSlice";
import us from '../../img/us.png';
import cn from '../../img/cn.png';
import eu from '../../img/eu.png';
import gb from '../../img/gb.png';
import ind from '../../img/ind.png';
import jp from '../../img/jp.png';
import cd from '../../img/cd.png';


const initialState = {
    accountList: [],
    status: 'IDLE',
    recipient: [],
    transactions: [],
    rates: null,
};

const token = sessionStorage.getItem('access_token');

export const createAccount = createAsyncThunk('account/createAccount', async (accountData) => {
    try {
        const response = await api.post('/account/create', accountData, {Authorization: token})
        return response.data;
    } catch (error) {
        console.log(`Error occurred ${error.message}`);
    }
});

export const getAccounts = createAsyncThunk('account/getAccounts', async () => {
    try{
        console.log(`Token: ${token}`)
        const response = await api.get('/account/list', {Authorization: token})
        return response.data;
    } catch (error) {
        console.log(`Error occurred ${error.message}`);
    }
})

export const getRecipient = createAsyncThunk('account/fetchAccountHolder', async (details) => {
    try{
        console.log(details)
        const {data, error} = await api.post(`/account/find`, details, {Authorization: token})
        if (error) throw error;
        console.log(data)
        return data;
    } catch (error) {
        throw new Error(error.message)
    }
})

export const transferFunds = createAsyncThunk('account/transferFunds', async (details) => {
    try{
        console.log(`Transfer details: ${JSON.stringify(details)}`)
        const {data, error} = await api.post(`/account/transfer`, details, {Authorization: token})
        if (error) throw error;
        console.log(data)
        return data;
    } catch (error) {
        throw new Error(error.message)
    }
})

export const convertCurrency = createAsyncThunk('account/convertCurrency', async (details) => {
    try{
        console.log(`Conversion details: ${JSON.stringify(details)}`)
        const {data, error} = await api.post(`/account/convert`, details, {Authorization: token})
        if (error) throw error;
        return data;
    } catch (error) {
        throw new Error(error.message)
    }
})

export const getExchangeRate = createAsyncThunk('account/getExchangeRates', async () => {
    try{
        const {data, error} = await api.get(`/account/rates`, {Authorization: token})
        if (error) throw error;
        console.log(data)
        return data;
    } catch (error) {
        throw new Error(error.message)
    }
})

const accountSlice = createSlice({
    name: 'account',
    initialState,
    reducers: {
        resetAccountState: (state) => {
            state.status = 'IDLE';
        },
        resetRecipient: (state) => {
            state.recipient = null;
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
        builder.addCase(getRecipient.pending, (state) => {
            state.status = 'PENDING';
        })
        builder.addCase(getRecipient.fulfilled, (state, action) => {
            state.status = 'SUCCESS';
            console.log(`Current state: ${state.status}`)
            state.recipient = action.payload;
        })
        builder.addCase(getRecipient.rejected, (state, action) => {
            state.status = 'FAILED';
            console.log('Account holder search failed:', action.error)
        })
        builder.addCase(transferFunds.pending, (state) => {
            state.status = 'PENDING';
        })
        builder.addCase(transferFunds.fulfilled, (state, action) => {
            state.status = 'SUCCESS';
            console.log(`Current state: ${state.status}`)
            state.transactions.push(action.payload);
        })
        builder.addCase(transferFunds.rejected, (state, action) => {
            state.status = 'FAILED';
            state.error = action.payload;
        })
        builder.addCase(convertCurrency.pending, (state) => {
            state.status = 'PENDING';
        })
        builder.addCase(convertCurrency.fulfilled, (state, action) => {
            state.status = 'SUCCESS';
            console.log(`Transaction details: ${JSON.stringify(action.payload)}`)
            state.transactions.push(action.payload);
        })
        builder.addCase(convertCurrency.rejected, (state, action) => {
            state.status = 'FAILED';
            state.error = action.payload;
        })
        builder.addCase(getExchangeRate.pending, (state) => {
            state.status = 'PENDING';
        })
        builder.addCase(getExchangeRate.fulfilled, (state, action) => {
            state.status = 'SUCCESS';
            console.log(`Exchange rates: ${JSON.stringify(action.payload)}`)
            state.rates = action.payload;
        })
        builder.addCase(getExchangeRate.rejected, (state, action) => {
            state.status = 'FAILED';
            console.log('Exchange rate could not be found:', action.error)
        })
    }
});

export const { resetAccountState, resetRecipient } = accountSlice.actions;

export const fetchAccountList = (state) => state.account.accountList;
export const fetchAccountStatus = (state) => state.account.status;
export const fetchRecipient = (state) => state.account.recipient;
export const fetchRates = (state) => state.account.rates;

export default accountSlice.reducer;