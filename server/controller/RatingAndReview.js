const RatingAndReview = require("../model/RatingAndReviews");
const Course = require("../model/Course");

exports.createRating = async (req, res) => {
    try {
        const userId = req.user.id;
        const { rating, review, courseId } = req.body;
        // check karo ki jis user ne rating di hai usne enroll bhi kiya hai ya nhi

        const courseDetails = await Course.findOne({
            _id: courseId,
            StudentsEnrolled: userId,
        });
        if (!courseDetails) {
            return res.status(404).josn({
                success: false,
                message: "Student is not enrolled in the course"
            })
        }
        // user has not already given review
        const alreadyReview = await RatingAndReview.findOne({
            user: userId,
            course: courseId,
        });
        if (alreadyReview) {
            return res.status(403).josn({
                success: false,
                message: "course is already reviewed by the user",
            })
        }
        // now make review of the given user
        const ratingReview = await RatingAndReview.create({
            rating, review,
            course: courseId,
            user: userId,
        });
        // now update it in user
        const updatedCourseDetails = await Course.findByIdAndUpdate({ _id: courseId },
            {
                $push: {
                    ratingAndReviews: ratingReview._id,
                }
            },
            {
                new: true
            }
        );
        return res.status(200).json({
            success: true,
            message: "Rating and Review created Successfully",
            ratingReview,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}


exports.getAverageRating = async (req, res) => {
    try {
        const courseId = req.body.courseId;
        const result = await RatingAndReview.aggregate([
            {
                $match: {
                    course: new mongoose.Types.ObjectId(courseId),
                },
            },
            {
                $group: {
                    _id: null,
                    averageRaing: { $avg: "$rating" },
                }
            }
        ])
        if (result.length > 0) {
            return res.status(200).json({
                success: true,
                averageRaing: result[0].averageRaing,
            })
        }
        return res.status(200).json({
            success: true,
            message: 'Average Rating is 0, no ratings given till now',
            averageRating: 0,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}


exports.getAllRating = async (req, res) => {
    try {
        const allReviews = await RatingAndReview.find({}).sort({ raating: "desc" })
            .populate({
                path: "user",
                select: "firstName lastName email image"
            }).populate({
                path: "course",
                select: "courseName",
            })
            .exec();
        return res.status(200).json({
            success: true,
            message: "All reviews fetched successfully",
            data: allReviews,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        })
    }
}