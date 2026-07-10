import React from 'react'
import { useSelector } from 'react-redux'
import RenderCartCourses from './RenderCartCourses';
import RenderTotalAmount from './RenderTotalAmount';

const Cart = () => {
    const { totalPrice, totalItems } = useSelector((state) => state.cart);
    return (
        <div>
            <h1 className="mb-14 text-3xl font-medium text-richblack-5">Cart</h1>
            <p className="border-b border-b-richblack-400 pb-2 font-semibold text-richblack-400">
                {totalItems} Courses in Cart
            </p>
            {
                totalPrice > 0 ? (<div>
                    <RenderCartCourses/>
                    <RenderTotalAmount/>
                </div>) : (<div><p className="mt-14 text-center text-3xl text-richblack-100">
                    Your cart is empty
                </p></div>)
            }
        </div>
    )
}

export default Cart