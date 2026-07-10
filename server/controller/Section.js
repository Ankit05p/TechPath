const Section = require("../model/Section");
const Course = require("../model/Course");
const SubSection = require("../model/SubSection");

exports.createSection = async (req, res) => {
    try {
        const { sectionName, courseId } = req.body;
        // validation
        if (!sectionName || !courseId) {
            return res.status(400).json({
                success: false,
                message: "Missing required properties",
            });
        }
        // make entry in db of section
        const newSection = await Section.create({ sectionName });
        // course mai updated karo ise
        const updatedCourse = await Course.findByIdAndUpdate(courseId, {
            $push: {
                courseContent: newSection._id,
            },
        }, { new: true }).populate({
            path: "courseContent", populate: {
                path: "subSection",
            }
        }).exec();

        // return responce
        res.status(200).json({
            success: true,
            message: "Section created successfully",
            updatedCourse,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "internal sercer error",
            error: error.message,
        });
    }
}

//  next we want to create updated section for section
exports.updatedSection = async (req, res) => {
    try {
        // fetch data
        const { sectionName, sectionId, courseId } = req.body;
        const sectionDetail = await Section.findByIdAndUpdate(sectionId,
            {
                sectionName
            },
            { new: true },
        );
        const courseDetail = await Course.findById(courseId).populate(
            {
                path: "courseContent",
                populate: {
                    path: "subSection",
                }
            },
        ).exec();
        return res.status(200).json({
            success: true,
            message: sectionDetail,
            data: courseDetail,
        });
    }
    catch (error) {
        console.log("Error updating section:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

// here the code of deleting of section
exports.deleteSection = async (req, res) => {
    try {
        const { sectionId, courseId } = req.body;
        // first we remove from courseId se
        await Course.findByIdAndUpdate(courseId, {
            $pull: { courseContent: sectionId },
        });
        // remove form section
        const findSection = await Section.findById(sectionId);
        if (!findSection) {
            return res.status(404).json({
                success: false,
                message: "Section not Found",
            });
        }
        // deleting form sub section
        await SubSection.deleteMany({ _id: { $in: findSection.subSection } });
        await Section.findByIdAndDelete(sectionId);
        const couurse = await Course.findById(courseId).populate({
            path: "courseContent",
            populate: {
                path: "subSection"
            }
        })
            .exec();

        res.status(200).json({
            success: true,
            message: "Section deleted",
            data: couurse,
        });
    }
    catch (error) {
        console.error("Error deleting section:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
}

