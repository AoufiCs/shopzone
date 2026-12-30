import { createSlice } from "@reduxjs/toolkit";

const filtersSlice=createSlice({

    name:"filters",
    initialState:{
        search: '', category: 'all', sort: 'default', page: 1
    },
    reducers:{
        setSearch(state,action){
            state.search=action.payload;
        },
        setCategory(state,action){
            state.category=action.payload;
        },
        setSort(state,action){
            state.sort=action.payload;
        },
        setPage(state,action){
            state.page=action.payload;
        },
        resetFilters(state,action){
            state.search='';
            state.category='all';
            state.sort='default';
            state.page=1;
        }   
    }
});
export const{setSearch, setCategory, setSort, setPage, resetFilters}=filtersSlice.actions;
export default filtersSlice.reducer;