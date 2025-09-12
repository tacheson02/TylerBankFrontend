import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import api from "../../api/api";

const initialState = {
    card: null,
    transactions: [],
    status: 'IDLE'
}

export const createCard = createAsyncThunk("card/create", async (amount) => {
    try {
        const {data, error} = await api.post("card/create", amount, {Authorization: sessionStorage.getItem('access_token')});
        if(error) throw error;
        console.log(data)
        return data
    } catch (err) {
        throw new Error(err.message)
    }
})

export const creditCard = createAsyncThunk("card/credit", async (amount) => {
    try {
        const {data, error} = await api.post("card/credit", amount, {Authorization: sessionStorage.getItem('access_token')});
        if(error) throw error;
        console.log(data)
        return data
    } catch (err) {
        throw new Error(err.message)
    }
})

export const debitCard = createAsyncThunk("card/debit", async (amount) => {
    try {
        const {data, error} = await api.post("card/debit", amount, {Authorization: sessionStorage.getItem('access_token')});
        if(error) throw error;
        console.log(data)
        return data
    } catch (err) {
        throw new Error(err.message)
    }
})

export const getCard = createAsyncThunk("card/get", async () => {
    try {
        const {data, error} = await api.get("card/balance",  {Authorization: sessionStorage.getItem('access_token')});
        if(error) throw error;
        console.log(data)
        return data
    } catch (err) {
        throw new Error(err.message)
    }
})

export const cardSlicer = createSlice(
    {
        name: 'card',
        initialState,
        reducers: {
            resetCardState: (state) => {
                state.status = 'IDLE';
            }
        },
        extraReducers: (builder) => {
            builder.addCase(createCard.pending, (state) => {
                state.status = 'PENDING'
            })
            builder.addCase(createCard.fulfilled, (state, action) => {
                console.log('Card created successfully')
                console.log(action.payload)
                state.card = {...action.payload, img: creditCardImage}
                state.status = 'SUCCESS'
            })
            builder.addCase(createCard.rejected, (state) => {
                console.log('Card creation failed')
                state.status = 'FAILED'
            })
            builder.addCase(debitCard.pending, (state) => {
                state.status = 'PENDING'
            })
            builder.addCase(debitCard.fulfilled, (state, action) => {
                console.log('Card debited successfully')
                console.log(action.payload)
                state.transactions.push(action.payload)
                state.status = 'SUCCESS'
            })
            builder.addCase(debitCard.rejected, (state) => {
                console.log('Card debit failed')
                state.status = 'FAILED'
            })
            builder.addCase(creditCard.pending, (state) => {
                state.status = 'PENDING'
            })
            builder.addCase(creditCard.fulfilled, (state, action) => {
                console.log('Card credited successfully')
                console.log(action.payload)
                state.transactions.push(action.payload)
                state.status = 'SUCCESS'
            })
            builder.addCase(creditCard.rejected, (state) => {
                console.log('Card credit failed')
                state.status = 'FAILED'
            })
            builder.addCase(getCard.pending, (state) => {
                state.status = 'PENDING'
            })
            builder.addCase(getCard.fulfilled, (state, action) => {
                console.log('Card fetched security')
                console.log(action.payload)
                state.card = {...action.payload, img: creditCardImage}
                state.status = 'SUCCESS'
            })
            builder.addCase(getCard.rejected, (state) => {
                console.log('Card credit failed')
                state.status = 'FAILED'
            })
        }
    }
)

export const { resetCardState } = cardSlicer.actions;

export default cardSlicer.reducer;

export const fetchCard = (state) => state.card.status;
export const card = state => state.card.card;