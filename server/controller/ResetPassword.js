const User = require("../model/User");
const mailSender = require("../utils/mailSender");
const crypto = require("crypto");
const bcrypt = require("bcrypt");

exports.resetPasswordToken = async (req, res) => {
    try {
        const email = req.body.email;
        const user = await User.findOne({ email });
        if (!user) {
            return res.json({
                success: false,
                message: `This Email: ${email} is not Registered With Us Enter a Valid Email `,
            });
        }
        // create token for expiry
        const token = crypto.randomUUID();
        const updatedDetails = await User.findOneAndUpdate({ email: email }, {
            token: token,
            resetPasswordexpires: Date.now() + 3600000,
        }, { new: true });
        // uer for rest passweord
        const url = `http://localhost:3000/update-password/${token}`;
        await mailSender(email, "Password Reset", `Your Link for email verification is ${url}. Please click this url to reset your password.`);
        res.json({
            success: true,
            message: "Email Sent Successfuly, Please check your email to continue further ",
        })
    }
    catch (error) {
        return res.json({
            error: error.message,
            success: false,
            message: `Some Error in Sending the Reset Message`,
        });
    }
}

// For reset password
exports.resetPassword = async (req, res) => {
    try {
        const { password, confirmPassword, token } = req.body;
        if (confirmPassword !== password) {
            return res.json({
                success: false,
                message: "Password and confirm password Does not match",
            });
        }
        // for verify token [[token expire to nahi hui]]
        // baad to check karna hai error to nahi ahi yahap
        // yha pe error ho sakti hai
        // asdfasdfaf
        const userDetails = await User.findOne({ token: token });
        if (!userDetails) {
            return res.json({
                success: false,
                message: "Token is invalid",
            });
        }
        // for cheking ki token  expires to nahi hui
        if (Date.now() > userDetails.resetPasswordexpires) {
            return res.json({
                success: false,
                message: "Token is Expired, Please Regenerate Your Tokne",
            });
        }
        const encryptNewPassword = await bcrypt.hash(password, 10);
        await User.findOneAndUpdate({ token: token }, { password: encryptNewPassword }, { new: true });
        res.json({
            success: true,
            message: "password Reset succesfullly",
        })

    }
    catch (error) {
        return res.json({
            error: error.message,
            success: false,
            message: `Some Error in Updating the Password`,
        });
    }
}
