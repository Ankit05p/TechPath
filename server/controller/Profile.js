const Profile = require("../model/Profile");
const User = require("../model/User");
const { uploadImageToCloudinary } = require("../utils/imageUploader");

exports.updatedProfile = async (req, res) => {
    try {
        // fetch data
        const {
            firstName,
            lastName,
            dateOfBirth,
            about,
            contactNumber,
            gender
        } = req.body;
        const id = req.user.id;
        // user validation
        const userDetails = await User.findById(id);
        const profile = await Profile.findById(userDetails.additionalDetail);
        // updated profile
        // name user mai jayga
        const user = await User.findByIdAndUpdate(id, { firstName, lastName, }, { new: true });
        profile.dateOfBirth = dateOfBirth;
        profile.about = about;
        profile.gender = gender;
        profile.contactNumber = contactNumber;
        await profile.save();
        // populate in user
        const updatedUser = await User.findById(id).populate("additionalDetail").exec();
        return res.json({
            success: true,
            message: "Profile updated successfully",
            updatedUser,
        });

    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            error: error.message,
        });
    }
}

// delete accout 
exports.deleteAccout = async (req, res) => {
    try {
        // fecth account delete use id
        const id = req.user.id;
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found",
            });
        };
        // pahle profile delete karo 
        await Profile.findByIdAndDelete(user.additionalDetail);
        // ab is user ne jis course mai enroll kiya hai bo bhi delete
        // ye feathure baad kyu add karege
        // fir user ko hi delere karo
        await User.findByIdAndDelete(id);
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "User cannot be deleted successfully",
        });
    }
}

// GET all user details
exports.getAllUserDetails = async (req, res) => {
    try {
        const id = req.user.id;
        const userDetails = await User.findById(id).populate("additionalDetail").exec();
        console.log(userDetails);
        res.status(200).json({
            success: true,
            message: "user Data Fetched successfully",
            data: userDetails,
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
        });
    }
}


// exports.updateDisplayPicture = async (req,res) =>
// {
//     try
//     {
//         const displayPhoto = req.files.displayPicture;
//         const userId = req.body.id;
//         const image = await uploadImageToCloudinary(displayPhoto,process.env.FOLDER_NAME,
//             1000,1000
//         )

//     }
//     catch(error)
//     {

//     }
// }








