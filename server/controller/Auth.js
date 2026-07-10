const User = require("../model/User");
const OTP = require("../model/OTP");
const Profile = require("../model/Profile");
const otpGenerator = require("otp-generator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mailSender = require("../utils/mailSender");

// for using env file data
require("dotenv").config();

// THIS FIELD FOR OTP  
// NEW USER KE SIGNIN KE LIYE OTP VARIFICATION
exports.sendotp = async (req, res) => {
    try {
        const { email } = req.body;
        // for checking if user is already present 
        // find user with procided email
        // console.log(email);
        const checkUserPresent = await User.findOne({ email });
        if (checkUserPresent) {
            return res.status(401).json({
                success: false,
                message: `user is Already Registered`,
            })
        }
        // console.log("before otp");
        // next we generate a otp for singup
        let otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false,
        });
        let result = await OTP.findOne({ otp });
        // otp validation
        while (result) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false,
            });
            result = await OTP.findOne({ otp });
        }
        // console.log("otp is " ,otp);

        // Ab OTP ki OTP model mai entry create kar do
        const otpBody = await OTP.create({ email, otp });
        // console.log("otp saved");
        res.status(200).json({
            success: true,
            otp,
            message: `otp Sent Succesfully`,
            otpBody,
        });
    }
    catch (error) {
        console.log(error.message);
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}

// CONTROLLER FOR SIGNUP REQUEST
exports.signup = async (req, res) => {
    try {
        // fetch data from req body
        // console.log("data from ",req.body);
        const { firstName, lastName, email, password, confirmPassword,
            accountType, contactNumber, otp,
        } = req.body;
        // console.log(otp);
        // next we want to check validation
        if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
            return res.status(403).json({
                success: false,
                message: "All field are required",
            });
        }
        // console.log("email is ", email);

        // check password or confirm password is same or not 
        if (password !== confirmPassword) {
            return res.status(430).json({
                success: false,
                message: "password and confirm passwoed dont match"
            })
        }
        // console.log("before user finding")
        // check karo ki user pahle se to exit nahi karta
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User alredy exists"
            })
        }

        // next we find most new otp
        // console.log("before otp interection")
        const response = await OTP.findOne({ email }).sort({ createdAt: -1 });

        // console.log("response is ", response);

        if (!response) {
            return res.status(400).json({
                success: false,
                message: "The otp is not valid",
            });
        }

        if (otp !== response.otp) {
            return res.status(400).json({
                success: false,
                message: "The otp is not valid",
            });
        }

        // console.log("before the hash pass")

        const hashedPassword = await bcrypt.hash(password, 10);
        // create Addional profile for user
        const profileDetails = await Profile.create({
            gender: null,
            dateOfBirth: null,
            about: null,
            contactNumber: null,
        });
        // console.log("before the save ")
        const user = await User.create({
            firstName, lastName, email, contactNumber,
            password: hashedPassword,
            accountType: accountType,
            additionalDetail: profileDetails._id,
            image: `https://ui-avatars.com/api/?name=${firstName}+${lastName}`,
        });

        return res.status(200).json({
            success: true,
            user,
            message: "User registered successfully",
        })


    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "User cant be reg, please try again",
        })
    }
}

// LOGIN CONROLLER FOR USER
exports.login = async (req, res) => {
    try {
        // fetch data from 
        const { email, password } = req.body;
        // validation
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: `Please Fill up All the required Field`,
            })
        }
        // find user with provided email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: `user is not registered`,
            })
        }
        // for checking password is right or wrong
        if (await bcrypt.compare(password, user.password)) {
            const payload = {
                email: user.email,
                id: user._id,
                accountType: user.accountType,
            }
            const token = jwt.sign(payload, process.env.JWT_SECRET,
                {
                    expiresIn: "48h",
                }
            );
            // user = user.toObject();
            user.token = token;
            user.password = undefined;

            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            };

            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: `User Login success`,
            })
        }
        else {
            return res.status(401).json({
                success: false,
                message: `Password is incorrect`,
            })
        }
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: `Login Failure Please Try Again`,
        })
    }
}

// Controller for changing Password
exports.changePassword = async (req, res) => {
    try {
        // get data from user ki body
        // const{email} = req.body;
        const userId = req.body.id;
        const userDetails = await User.findOne({ _id: userId });
        const { oldPassword, newPassword } = req.body;
        const isPasswordMatch = await bcrypt.compare(oldPassword, userDetails.password);
        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "The Password is incorrect",
            })
        }

        const encryptNewPassword = await bcrypt.hash(newPassword, 10);
        const updatedUserDetails = await User.findByIdAndUpdate(userId, { password: encryptNewPassword }, { new: true });

        // send notification for chenging password
        try {
            const emailResponse = await mailSender(updatedUserDetails.email,
                "Password for your account has been updated",
                passwordUpdated(
                    updatedUserDetails.email,
                    `Password updated successfully for ${updatedUserDetails.firstName} ${updatedUserDetails.lastName}`
                )
            )
        }
        catch (error) {
            console.log("Error occurred while sending email", error);
            return res.status(500).json({
                success: false,
                message: "Error occured while sending email",
                error: error.message,
            })
        }

        return res.status(200).json({
            success: true,
            message: "Password updated successffully",
        })
    }
    catch (error) {
        console.error("Error occurred while updating password:", error)
        return res.status(500).json({
            success: false,
            message: "Error occurred while updating password",
            error: error.message,
        })
    }
}