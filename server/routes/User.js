const express = require("express");
const router = express.Router();

const { sendotp, signup, login, changePassword } = require("../controller/Auth");
const { resetPasswordToken, resetPassword } = require("../controller/ResetPassword")
const {auth, isInstructor, isStudent, isAdmin } = require("../middlewares/auth");

router.post("/login",login);  // done
router.post("/signup",signup); // done
router.post("/sendotp",sendotp); // done
router.post("/changepassword", auth, changePassword);

router.post("/reset-password-token", resetPasswordToken);
router.post("/reset-password", resetPassword);

module.exports = router;