
import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({

    name: "cart",
    initialState: {
        items: [{ id, title, price, thumbnail, stock, quantity }]
    },
    reducers: {
        addItem(state, action) {
            const item = action.payload;
            const existingItem = state.items.find(i => i.id === item.id);
        
    },
        removeItem(state, action) {
            const id = action.payload;
            state.items = state.items.filter(i => i.id !== id);
        },
        setQuantity(state, action) {
            const { id, quantity } = action.payload;
            const existingItem = state.items.find(i => i.id === id);
            if (existingItem) {
                existingItem.quantity = quantity;
            }
        },
        clearCart(state, action) {
            state.items = [];
        }
    }
});
export const { addItem, removeItem, setQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;