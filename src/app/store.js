import { configureStore } from '@reduxjs/toolkit';


export const store = configureStore({
    reducer: {
        auth:authReducer,
        favorites:favoritesReducer,
        cart:cartReducer,
        products:productsReducer,
        filters:filtersReducer
    }
})