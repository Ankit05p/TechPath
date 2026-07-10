import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    step: 1,
    course: null,
    paymentLoading: false,
}

const courseSlice = createSlice({
    name: "course",
    initialState,
    reducers: {
        setStep: (state, action) => {
            state.step = action.payload
        },
        setCourse: (state, action) => {
            state.course = action.payload
        },
        resetCourseState: (state) => {
            state.step = 1
            state.course = null
            state.editCourse = false
        },
        setPaymentLoading: (state, action) => {
            state.paymentLoading = action.payload
        },
    }
})

export const { setStep, setCourse, resetCourseState, setPaymentLoading} = courseSlice.actions;
export default courseSlice.reducer