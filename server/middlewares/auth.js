const User = require("../model/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();


// for auth for user
exports.auth = async (req, res, next) => {
    try {
        // console.log(req.body.token);
        // console.log(req.cookies.token);
        // console.log(req.header("Authorization").replace("Bearer ", ""));
        const token = req.cookies.token || req.body.token ||
            req.header("Authorization").replace("Bearer ", "");
            console.log("token is ",token);
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Missing",
            });
        }
        // if token aa gyi so verify it
        try {
            console.log("inside try block in auth")
            const decodeToken = await jwt.verify(token, process.env.JWT_SECRET);
            console.log(decodeToken);
            req.user = decodeToken;
        }
        catch (error) {
            return res.status(401).json({
                success: false,
                message: "token is invalid",
            })
        }
        // If Jwt is valid, move on the next middlerwaee,
        next();
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: `Something Went Wrong While Validating the Token`,
        });
    }
}

//  for validation that this person is student or not
exports.isStudent = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a Protected Route for Students",
            });
        }
        next();
    }
    catch {
        return res
            .status(500)
            .json({ success: false, message: `User Role Can't be Verified` });
    }
};

//  for validation for IsAding
exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a Protected Route for Admin",
            });
        }
        next();
    }
    catch {
        return res
            .status(500)
            .json({ success: false, message: `User Role Can't be Verified` });
    }
};

exports.isInstructor = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Instructor") {
            return res.status(401).json({
                success: false,
                message: "This is a Protected Route for Instructor",
            });
        }
        next();
    }
    catch {
        return res
            .status(500)
            .json({ success: false, message: `User Role Can't be Verified` });
    }
};