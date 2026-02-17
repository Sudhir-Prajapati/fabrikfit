import { createSlice } from '@reduxjs/toolkit'
import React from 'react'

const cartSlice = createSlice({
    name:"cart",
    initialState:{
        cart:[],
        qty:0,
        totalAmount:0,
    },
    reducers:{
        addToCart: (state,action) => {
            console.log("add to cart");
            console.log("state and action.payload : ",state , action.payload);

            const existingItem = state.cart.filter((item) => item.id === action.payload.id)
            console.log("existing item : ",existingItem);

            if(existingItem.length < 1)
            {
                state.cart.push({...action.payload , quentity:1})     
                state.qty += 1
                console.log("add to cart in the if ");
            }

            console.log("cart info : ",state.cart);
            
        },
        removeFromCart: (state,action) => {
            console.log("remove From Cart");
            console.log(state , action);

            state.cart = state.cart.filter((data) => data.id !== action.payload)
            state.qty -= 1
            
        },
        totalAmount: (state) => {

            const total = state.cart.reduce((acc,curr) => 
            {
                    console.log("total amount ");
                    return acc + ( curr.price * curr.quentity)
            },0)
            state.totalAmount = total
        },
        quentityIncrease: (state,action) => {

            console.log("qty increase ..");
            
            const item = state.cart.find(data => data.id === action.payload)

            if(item)
            {
                item.quentity += 1
            }
            

            console.log("in card id check",item);
        },
        quentityDecrease: (state,action) => {
            
            console.log("qty decrease ..");

            const item = state.cart.find(data => data.id === action.payload)

            if(item)
            {
                if(item.quentity > 1)
                {
                    item.quentity -= 1
                }
            }
            
        },
    }
})

export const {addToCart , removeFromCart , totalAmount , quentityIncrease,quentityDecrease} = cartSlice.actions
export default cartSlice.reducer
