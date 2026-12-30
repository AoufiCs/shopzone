import { createSlice } from "@reduxjs/toolkit";

const productsSlice=createSlice({

    name:"products",
    initialState:{
        items: [], total: 0, selected: null, categories: [],
        status: 'idle', // idle | loading | succeeded | failed
        error: null
    },
    reducers:{
       
    }
});

export default productsSlice.reducer;