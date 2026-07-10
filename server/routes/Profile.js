const express = require("express");
const router = express.Router();

const {auth, isInstructor, isStudent, isAdmin } = require("../middlewares/auth");
const {updatedProfile,deleteAccout,getAllUserDetails} = require("../controller/Profile");

router.post("/updatedProfile",auth,updatedProfile);
router.delete("/deleteAccout",auth,deleteAccout);
router.get("/getAllUserDetails",auth,getAllUserDetails);

module.exports = router;
