const Course = require("../model/Course");
const User = require("../model/User");
const Catagory = require("../model/Tag");
const { uploadImageToCloudinary } = require("../utils/imageUploader");
require("dotenv").config();

exports.createCourse = async (req, res) => {
    try {
        // sabse pahle ki kon sa user course create karne aaya hai
        // pahle auth se pta chal jayha ki user Instructor hai ki nahi to bha user ki body mai se User ki id mil jaygi
        const userId = req.user.id;
        // get all data from user
        const { courseName, courseDescription, whatYouWillLearn, price,
            category, status
        } = req.body;
        // get thumbnail from user
        const thumbnail = req.files.thumbnailImage;

        if (!courseName || !courseDescription || !whatYouWillLearn || !price || !category) {
            return res.status(400).json({
                success: false,
                message: "All Field are Mandatory"
            })
        }
        if (!status)
            status = "Draft"
        // For Findingd Instructor detail and user check hoke hi aaya hai ki bo instructor hai using auth
        const instructorDetails = await User.findById(userId);
        if (!instructorDetails) {
            return res.status(404).json({
                success: false,
                message: "instructor Details Not found",
            })
        }
        // Tag bhi mention karna hai to 
        const categoryDetails = await Catagory.findById(category);
        if (!categoryDetails) {
            return res.status(404).json({
                success: false,
                message: "Category Details NOt found",
            })
        }
        const thumbnailImage = await uploadImageToCloudinary(thumbnail,
            process.env.FOLDER_NAME
        );
        // NOw create a new course by instructo
        const newCourse = await Course.create({
            courseName,
            courseDescription,
            instructor: instructorDetails._id,
            whatYouWillLearn,
            price,
            category: categoryDetails._id,
            thumnnail: thumbnailImage.secure_url,
            status
        });

        // add details on insructor
        await User.findByIdAndUpdate(
            instructorDetails._id,
            {
                $push: {
                    courses: newCourse._id,
                }
            },
            { new: true }
        )
        // add new couse on catory
        await Catagory.findByIdAndUpdate(
            category,
            {
                $push: { courses: newCourse._id },
            },
            { new: true },
        )
        res.status(200).json({
            success: true,
            message: "course successfully created",
            data: newCourse,
        })

    }
    catch (error) {
        // Handle any errors that occur during the creation of the course
        console.error(error)
        res.status(500).json({
            success: false,
            message: "Failed to create course",
            error: error.message,
        })
    }
}

exports.editCourse = async (req, res) => {
    try {
        const { courseId, courseName, courseDescription, whatYouWillLearn, price,
            category, status
        } = req.body;

        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: "Course ID is required",
            })
        }

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            })
        }

        // If Thumbnail Image is found, update it
        if (req.files && req.files.thumbnailImage) {
            const thumbnail = req.files.thumbnailImage;
            const thumbnailImage = await uploadImageToCloudinary(
                thumbnail,
                process.env.FOLDER_NAME
            );
            course.thumnnail = thumbnailImage.secure_url;
        }

        // Update only the fields that are actually sent
        if (courseName !== undefined) course.courseName = courseName;
        if (courseDescription !== undefined) course.courseDescription = courseDescription;
        if (whatYouWillLearn !== undefined) course.whatYouWillLearn = whatYouWillLearn;
        if (price !== undefined) course.price = price;
        if (status !== undefined) course.status = status;
        if (category !== undefined) course.category = category;

        await course.save();

        const updatedCourse = await Course.findById(courseId)
            .populate({
                path: "instructor",
                // populate: { path: "additionalDetails" },
            })
            // .populate("category")
            .populate("ratingAndReviews")
            .populate({
                path: "courseContent",
                populate: { path: "subSection" },
            })
            .exec();

        return res.status(200).json({
            success: true,
            message: "Course updated successfully",
            data: updatedCourse,
        })
    }
    catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Failed to update course",
            error: error.message,
        })
    }
}

// Get Detail of All given couse
exports.getAllCourses = async (req, res) => {
    try {
        // fetch allcourse
        const allcourse = await Course.find({}, {
            courseName: true,
            price: true,
            thumnnail: true,
            instructor: true,
        }).populate("instructor").exec();

        return res.status(200).json({
            success: true,
            data: allcourse,
        })
    }
    catch (error) {
        console.log(error)
        return res.status(404).json({
            success: false,
            message: `Can't Fetch Course Data`,
            error: error.message,
        })
    }
}


exports.getCourseDetails = async (req, res) => {
    try {
        const { courseId } = req.body;

        const courseDetails = await Course.findById(courseId)
            .populate({
                path: "instructor",
                populate: {
                    path: "additionalDetail",
                },
            })
            .populate("category")
            .populate("ratingAndReviews")
            .populate({
                path: "courseContent",
                populate: {
                    path: "subSection",
                    select: "-videoUrl",
                },
            }).exec();

        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: "Course not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: courseDetails,
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};







