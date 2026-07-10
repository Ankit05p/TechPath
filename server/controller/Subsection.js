const Section = require("../model/Section");
const SubSection = require("../model/SubSection");
const { uploadImageToCloudinary } = require("../utils/imageUploader");
// const {uploadImageToCloudinary} = require("../utils/imageUploader");
require("dotenv").config();

exports.createSubSection = async (req, res) => {
    try {
        const { sectionId, title, des } = req.body;
        const video = req.files.video;
        console.log(sectionId, title, des, video);
        if (!sectionId || !title || !des || !video) {
            return res.status(404).json({
                success: false,
                message: `All Field are Required sectionId ${sectionId} title ${title} descript ${des} video ${video}`
            })
        }
        // matlab sab sahi hai jo video ko cloudinary pe upload karke uska url save karna hoga
        const uploadDetails = await uploadImageToCloudinary(video, process.env.FOLDER_NAME);
        // video upload ki link aa gyi than add sub section than update section
        const SubSectionDetails = await SubSection.create({
            title: title, timeDuration: `${uploadDetails.duration}`,
            description: des, videoUrl: uploadDetails.secure_url
        });
        // ab ise section mai update karo
        // console.log("subSectionDetails", SubSectionDetails);
        const updateSection = await Section.findByIdAndUpdate(
            sectionId,
            {
                $push: {
                    subSection: SubSectionDetails._id
                }
            },
            {
                new: true
            }
        )
        .populate("subSection").exec();

        // console.log("updateSection", updateSection);
        // console.log("Looking for sectionId:", sectionId);
        // const existingSection = await Section.findById(sectionId);
        // console.log("Does it exist?", existingSection);

        return res.status(200).json({
            success: true,
            data: updateSection
        })
    }
    catch (error) {
        console.error("Error creating new sun_section : ", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error: error.message,
        })
    }
}

exports.updateSubSection = async (req, res) => {
    try {
        const { sectionId, subSectionId, title, description } = req.body;
        const subSection = await SubSection.findById(subSectionId);
        if (!subSection) {
            return res.status(404).json({
                success: false,
                message: "SubSection not found",
            })
        }
        if (title !== undefined)
            subSection.title = title;

        if (description !== undefined)
            subSection.description = description;
        if (req.files && req.files.video !== undefined) {
            const video = req.files.video;
            const uploadDetails = await uploadImageToCloudinary(video, process.env.FOLDER_NAME);
            subSection.videoUrl = uploadDetails.secure_url
            subSection.timeDuration = `${uploadDetails.duration}`
        }
        await subSection.save();
        const updatedSection = await Section.findById(sectionId).populate("subSection");
        return res.json({
            success: true,
            message: "Section updated successfully",
            data: updatedSection,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "An error occurred while updating the section",
        })
    }
}

exports.deleteSubSection = async (req, res) => {
    try {
        const { subSectionId, sectionId } = req.body;
        await Section.findByIdAndDelete({ _id: sectionId },
            {
                $pull: { subSection: subSectionId },
            },
        )
        const subSection = await SubSection.findByIdAndDelete({ _id: subSectionId });
        if (!subSection) {
            return res.status(400).json({
                success: false,
                message: "SubSection not found",
            })
        }
        // now populate it in section
        const updatedSection = await Section.findById(sectionId).populate("subSection");
        return res.json({
            success: true,
            message: "SubSection deleted successfully",
            data: updatedSection,
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "An error occurred while deleting the SubSection",
        })
    }
}



