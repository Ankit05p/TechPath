const mongoose = require("mongoose");

const coursesSchema = new mongoose.Schema({
    courseName: {
        type: String,
    },
    courseDescription: {
        type:String,
    },
    whatYouWillLearn: {
		type: String,
	},
    instructor:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"user",
    },
    courseContent : [{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Section",
    }],
    ratingAndReviews : [{
        type:mongoose.Schema.Types.ObjectId,
        ref:"RatingAndReview",
    }],
    price: {
        type: Number,
    },
    thumnnail : {
        type: String,
    },
    // tag: {
    //     type:[String],
    //     required: true,
    // },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
    },
    StudentsEnrolled: [{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: true,
    }],
    instructions: {
        type:[String],
    },
    status: {
        type:String,
        enum:["Draft", "Published"],
    },
    createdAt: {
        type:Date,
        default:Date.now,
    }

});

module.exports = mongoose.model("Course",coursesSchema)