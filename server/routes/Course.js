const express = require("express");
const router = express.Router();

// import all course
const {createCourse,getAllCourses,getCourseDetails,editCourse} = require("../controller/Course");
const {createRating,getAverageRating,getAllRating} = require("../controller/RatingAndReview");
const {createSection,updatedSection,deleteSection} = require("../controller/Section");
const {createSubSection,updateSubSection,deleteSubSection} = require("../controller/Subsection");
const {createCategory,showAllCategories,categoryPageDetails} = require("../controller/tag");

// importanta middlewares for auth and authorization
const {auth, isInstructor, isStudent, isAdmin } = require("../middlewares/auth");
// Now crate all routes
// First cover all imp route for course creating
router.post("/createCourse",auth,isInstructor,createCourse);    // DONE
router.get("/getAllCourses",getAllCourses);
router.post("/getCourseDetails",getCourseDetails);
router.post("/editCourse",auth, isInstructor ,editCourse) // Done

// now cover all rating releted quary
router.post("/createRating",auth,isStudent,createRating);
router.get("/getAverageRating",getAverageRating);
router.get("/getAllRating",getAllRating);

// now cover all section releted route
router.post("/addSection",auth,isInstructor,createSection);  // DONE
router.post("/updateSection",auth,isInstructor,updatedSection) // done
router.post("/deleteSection", auth, isInstructor, deleteSection); // done

//now cover all subsection releted route
router.post("/addSubSection", auth, isInstructor, createSubSection);
router.post("/updateSubSection", auth, isInstructor, updateSubSection);
router.post("/deleteSubSection", auth, isInstructor, deleteSubSection); // done

// now cover all category releted route
router.post("/createCategory", auth, isAdmin, createCategory);
router.get("/showAllCategories", showAllCategories);  // done
router.post("/getCategoryPageDetails", categoryPageDetails); // done

module.exports = router;
