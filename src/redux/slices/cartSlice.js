import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
const initialState = {
    cart: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : [],
    totalPrice: localStorage.getItem("totalPrice") ? JSON.parse(localStorage.getItem("totalPrice")) : 0,
    totalItems: localStorage.getItem("totalItems") ? JSON.parse(localStorage.getItem("totalItems")) : 0,
}

const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        addToCart: (state, action) => {
            //  come form req
            const course = action.payload;
            // item pahle se to store nhi hai
            const index = state.cart.findIndex((item) => { item._id === course._id })
            // yadi mil gya to kuch nhi karna
            if (index >= 0) {
                toast.error("Course already in cart")
                return
            }
            state.cart.push(course);
            state.totalItems++
            state.totalPrice += course.price;

            localStorage.setItem("cart", JSON.stringify(state.cart));
            localStorage.setItem("totalPrice", JSON.stringify(state.totalPrice))
            localStorage.setItem("totalItems", JSON.stringify(state.totalItems))
            // show toast
            toast.success("Course added to cart")
        },
        removeFromCart: (state, action) => {
            const courseId = action.payload;
            const index = state.cart.findIndex((item) => item._id === courseId);
            if (index >= 0) {
                // If the course is found in the cart, remove it
                state.totalItems--
                state.totalPrice -= state.cart[index].price
                state.cart.splice(index, 1)
                // Update to localstorage
                localStorage.setItem("cart", JSON.stringify(state.cart))
                localStorage.setItem("total", JSON.stringify(state.total))
                localStorage.setItem("totalItems", JSON.stringify(state.totalItems))
                // show toast
                toast.success("Course removed from cart")
            }
        },
        resetCart: (state) => {
            state.cart = []
            state.totalPrice = 0
            state.totalItems = 0
            // Update to localstorage
            localStorage.removeItem("cart")
            localStorage.removeItem("total")
            localStorage.removeItem("totalItems")
        },
    }
});

export const { addToCart, removeFromCart, resetCart } = cartSlice.actions

export default cartSlice.reducer