import { configureStore } from "@reduxjs/toolkit";
import balanceSlice from "@/features/balance/model/balanceSlice"


const store = configureStore({
    reducer:{
        counter: balanceSlice
    }
})

export type RootState = ReturnType<typeof store.getState>

export default store
