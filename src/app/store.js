import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice";
import pageReducer from "../features/page/pageSlice";
import accountReducer from "../features/account/accountSlice";


const store = configureStore({
    reducer: {
        user: userReducer,
        page: pageReducer,
        account: accountReducer,
    },
});

export default store;