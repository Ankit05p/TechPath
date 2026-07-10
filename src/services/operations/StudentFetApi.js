import { toast } from "react-toastify";
import { studentEndpoints } from "./apis.js";
import { apiConnector } from "./apiConnector";
import { setPaymentLoading } from "../../redux/slices/courseSlice";
import { resetCart } from "../../redux/slices/cartSlice";
// require("dotenv").config({ path: "../../../server/.env" });
const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY;

const { COURSE_PAYMENT_API, COURSE_VERIFY_API, SEND_PAYMENT_SUCCESS_EMAIL_API } = studentEndpoints;

function loadScript(src) {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;

        script.onload = () => {
            resolve(true);
        }
        script.onerror = () => {
            resolve(false);
        }
        document.body.appendChild(script);
    })
}

export async function buyCourse(token, courseId, userDetails, navigate, dispatch) {
    const toastId = toast.loading("Loading....");
    try {
        const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
        if (!res) {
            toast.error("RazorPay SDK failed to load");
            return;
        }
        const orderResponse = await apiConnector({
            method: "POST",
            url: COURSE_PAYMENT_API,
            bodyData: {
                courseId
            },
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        console.log("response is ", orderResponse.data.data);
        if (!orderResponse.data.success) {
            throw new Error(orderResponse.data.message);
        }
        console.log("razorpay key",razorpayKey);
        const options = {
            key:razorpayKey,
            currency: orderResponse.data.data.currency,
            amount: `${orderResponse.data.data.amount}`,
            order_id: orderResponse.data.data.id,
            name: "TechPath",
            description: "Thank You for Purchasing the Course",
            // image: rzpLogo,
            prefill: {
                name: `${userDetails.firstName}`,
                email: userDetails.email
            },
            handler: function (response) {
                //send successful wala mail
                // sendPaymentSuccessEmail(response, orderResponse.data.message.amount, token);
                //verifyPayment
                verifyPayment({ ...response, courseId }, token, navigate, dispatch);
            }
        }
        // now call request
        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
        paymentObject.on("payment.failed", function (response) {
            toast.error("oops, payment failed");
            console.log(response.error);
        })


    } catch (error) {
        console.log("PAYMENT API ERROR.....", error);
        toast.error("Could not make Payment");
    }
    toast.dismiss(toastId);
} 





async function verifyPayment(bodyData, token, navigate, dispatch) {
    const toastId = toast.loading("Verifying Payment....");
    dispatch(setPaymentLoading(true));
    try{
        // const response  = await apiConnector("POST", COURSE_VERIFY_API, bodyData, {
        //     Authorization:`Bearer ${token}`,
        // })
        console.log("body data in verify payment",bodyData);

        const response = await apiConnector({
            method:"POST",
            url:COURSE_VERIFY_API,
            bodyData:bodyData,
            headers:{
                Authorization:`Bearer ${token}`,
            },
        })
        console.log("response after verify",response);

        if(!response.data.success) {
            throw new Error(response.data.message);
        }
        toast.success("payment Successful, ypou are addded to the course");
        navigate("/dashboard/enrolled-courses");
        dispatch(resetCart());
    }   
    catch(error) {
        console.log("PAYMENT VERIFY ERROR....", error);
        toast.error("Could not verify Payment");
    }
    toast.dismiss(toastId);
    dispatch(setPaymentLoading(false));
}