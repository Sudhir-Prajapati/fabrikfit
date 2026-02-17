import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
    name : "filters",
    initialState :{
        selectedCategory:[],
        priceRange:1000,
        sortOrder:"",
    },
    reducers:{
        toogleCategory: (state,action) => {
            const cat = action.payload

            if (state.selectedCategory.includes(cat)) {
                state.selectedCategory = state.selectedCategory.filter(c => c !== cat)
            } else {
                state.selectedCategory.push(cat)
            }
        },
        setPriceRange : (state , action) => {
            state.priceRange = action.payload
        },
        setSortOrder: (state,action) => {
            state.sortOrder = action.payload
        }
    }

})

export const {toogleCategory , setPriceRange , setSortOrder} = filterSlice.actions
export default filterSlice.reducer
