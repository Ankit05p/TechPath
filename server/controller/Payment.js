const { instance } = require("../config/rajorpay");
const Course = require("../model/Course");
const User = require("../model/User");
const mailSender = require("../utils/mailSender");
const { courseEnrollmentEmail } = require("../mail/templetes/courseEnrollmentEmail");
const { paymentSuccessEmail } = require("../mail/templetes/paymentSuccessEmail");
require("dotenv").config();
const mongoose = require("mongoose");
const crypto = require("crypto");

exports.capturePayment = async (req, res) => {
    try {
        const { courseId } = req.body;
        // req ki user se id string from mai aati hai
        const userId = req.user.id;
        if (!courseId) {
            return res.json({
                success: false,
                message: "please provide valid course ID",
            })
        }
        const courseDetails = await Course.findById(courseId);
        if (!courseDetails) {
            return res.json({
                success: false,
                message: "Could not find the course",
            })
        }
        // now check karo student pahle se to enroll nahi hai
        const cid = new mongoose.Types.ObjectId(userId);
        if (courseDetails.StudentsEnrolled.includes(cid)) {
            return res.status(200).json({
                success: false,
                message: "Student is already enrolled",
            })
        }
        // not create the order till here we have done all type of validation
        const amount = courseDetails.price;
        const currency = "INR";
        const options = {
            amount: amount * 100,
            currency,
            receipt: Math.random(Date.now()).toString(),
            notes:
            {
                courseId,
                userId
            }
        }

        const paymentResponse = await instance.orders.create(options);
        console.log(paymentResponse);
        res.json({
            success: true,
            data: paymentResponse,
        })
    }
    catch (error) {
        console.log(error)
        res
            .status(500)
            .json({ success: false, message: "Could not initiate order." })
    }

};

exports.verifySignature = async (req, res) => {
    try {

        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            courseId,
        } = req.body;

        const userId = req.user.id;

        const body =
            razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(body.toString())
            .digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Payment Verification Failed",
            });
        }

        const enrolledCourse =
            await Course.findByIdAndUpdate(
                courseId,
                {
                    $push: {
                        StudentsEnrolled: userId,
                    },
                },
                { new: true }
            );

        if (!enrolledCourse) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Payment Verified Successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};