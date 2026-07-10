const mongoose = require("mongoose");
// const { resetPasswordToken } = require("../controller/ResetPassword");

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required:true,
        trim:true,
    },
    lastName:{
        type:String,
        required:true,
        trim:true,
    },
    email:{
        type:String,
        required:true,
        trim: true,
    },
    password:{
        type:String,
        requied:true,
    },
    accountType:{
        type: String,
        enum:["Admin", "Student", "Instructor"],
        required:true,
    },
    actve:{
        type:Boolean,
        default:true,
    },
    approved:{
        type:Boolean,
        default:true,
    },
    additionalDetail:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Profile",
        required: true,
    },
    courses:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Course",
        },
    ],
    token:{
        type:String,
    },
    resetPasswordexpires:{
        type:Date,
    },
    image:{
        type:String,
        required:true,
    },
    courseProgress: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"courseProgress",
    },
},
{ timestamps: true });

module.exports = mongoose.model("user", userSchema);