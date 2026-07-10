import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux';
import { RxCross2 } from "react-icons/rx"
import { toast } from 'react-toastify';
import Upload from "../Uplaod.jsx"
import IconBtn from '../../../../common/IconBtn.jsx';
import { createSubSection, updateSection } from "../../../../../services/operations/courseDetailsAPI.js"
import { useEffect } from 'react';
import { setCourse } from '../../../../../redux/slices/courseSlice.js';

const SubSectionModal = ({ modalData, setModalData, add = false, view = false, edit = false, }) => {

    const { register, handleSubmit, setValue, formState: { errors }, getValue, } = useForm();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState();
    const { token } = useSelector((state) => state.auth);
    const { course } = useSelector((state) => state.course);

    useEffect(() => {
        if (view || edit) {
            // console.log("modalData", modalData)
            setValue("lectureTitle", modalData.title)
            setValue("lectureDesc", modalData.description)
            setValue("lectureVideo", modalData.videoUrl)
        }
    }, [])


    const isFormUpdated = () => {
        const currentValues = getValue();
        if (currentValues.lectureTitle !== modalData.title ||
            currentValues.lectureDesc !== modalData.description ||
            currentValues.lectureVideo !== modalData.videoUrl)
            return true;
        else
            return false;
    }

    const handleEditSubsection = async () => {
        const currentValues = getValues();
        // beacuse video in now send directly so make formdata whcih is inbuilt object
        const formData = new FormData();
        formData.append("sectionId", modalData.sectionId)
        formData.append("subSectionId", modalData._id)
        if (currentValues.lectureTitle !== modalData.title) {
            formData.append("title", currentValues.lectureTitle)
        }
        if (currentValues.lectureDesc !== modalData.description) {
            formData.append("description", currentValues.lectureDesc)
        }
        if (currentValues.lectureVideo !== modalData.videoUrl) {
            formData.append("video", currentValues.lectureVideo)
        }
        setLoading(true)
        const result = await updateSubSection(formData, token)
        if (result) {
            // console.log("result", result)
            // update the structure of course
            const updatedCourseContent = course.courseContent.map((section) =>
                section._id === modalData.sectionId ? result : section
            )
            const updatedCourse = { ...course, courseContent: updatedCourseContent }
            dispatch(setCourse(updatedCourse))
        }
        setModalData(null)
        setLoading(false)
    }

    const onSubmit = async (data) => {
        // if use come for only view so this is not working
        if (view) return;

        // but if you come for edit so call upDateSubSection call
        if (edit) {
            if (!isFormUpdated()) {
                toast.error("No changes made to the form")
            }
            else {
                handleEditSubsection()
            }
        }
        // if new data come so add this and make form and add data
        const formData = new FormData()
        // console.log("modalData ", modalData);
        // console.log("modalData ", data.lectureTitle);
        // console.log("modalData ", data.lectureDesc);
        // console.log("modalData ", data.lectureVideo);
        formData.append("sectionId", modalData)
        formData.append("title", data.lectureTitle)
        formData.append("des", data.lectureDesc)
        formData.append("video", data.lectureVideo)
        // console.log("form data ",formData);
        for (let pair of formData.entries()) {
            console.log(pair[0], pair[1]);
        }
        setLoading(true)
        //  now make subSection
        const result = await createSubSection(formData, token);
        // if result aa gya so is subsection ko section mai add karna padega
        // bha se update section aaya hai use section mai se use if ko fetch karo
        console.log("result to createSubSection", result);
        if (result) {
            // update the structure of course
            const updatedCourseContent = course.courseContent.map((section) =>
                section._id === modalData ? result : section
            )
            const updatedCourse = { ...course, courseContent: updatedCourseContent }
            dispatch(setCourse(updatedCourse))
        }
        // than ab isme updated section hai so course ko bhi update kar do
        setModalData(null)
        console.log("before setModalData");
        setLoading(false)
    }


    return (
        <div className="fixed inset-0 z-[1000] !mt-0 grid h-screen w-screen place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm bg-richblack-900">
            <div className="my-10 w-11/12 max-w-[700px] rounded-lg border border-richblack-400 bg-richblack-800">
                {/* here add model herder which show is this for adding new data or editing data */}
                <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
                    <p className="text-xl font-semibold text-richblack-5">
                        {view && "Viewing"} {add && "Adding"} {edit && "Editing"} Lecture
                    </p>
                    <button onClick={() => (!loading ? setModalData(null) : {})}>
                        <RxCross2 className="text-2xl text-richblack-5 cursor-pointer" />
                    </button>
                </div>
                {/* now add form model */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 px-8 py-10">
                    <Upload
                        name="lectureVideo"
                        label="Lecture Video"
                        register={register}
                        setValue={setValue}
                        errors={errors}
                        video={false}
                        viewData={view ? modalData.videoUrl : null}
                        editData={edit ? modalData.videoUrl : null}
                    />

                    <div className="flex flex-col space-y-2">
                        <label className="text-sm text-richblack-5" htmlFor="lectureTitle">
                            Lecture Title {!view && <sup className="text-pink-200">*</sup>}
                        </label>
                        <input
                            disabled={view || loading}
                            id="lectureTitle"
                            placeholder="Enter Lecture Title"
                            {...register("lectureTitle", { required: true })}
                            className="form-style w-full bg-richblack-600 rounded-md"
                        />
                        {/* {errors.lectureTitle && (
                            <span className="ml-2 text-xs tracking-wide text-pink-200">
                                Lecture title is required
                            </span>
                        )} */}
                    </div>
                    <div className="flex flex-col space-y-2">
                        <label className="text-sm text-richblack-5" htmlFor="lectureDesc">
                            Lecture Description{" "}
                            {!view && <sup className="text-pink-200">*</sup>}
                        </label>
                        <textarea
                            disabled={view || loading}
                            id="lectureDesc"
                            placeholder="Enter Lecture Description"
                            {...register("lectureDesc", { required: true })}
                            className="form-style resize-x-none min-h-[130px] w-full bg-richblack-600 rounded-md"
                        />
                        {/* {errors.lectureDesc && (
                            <span className="ml-2 text-xs tracking-wide text-pink-200">
                                Lecture Description is required
                            </span>
                        )} */}
                    </div>
                    {!view && (
                        <div className="flex justify-end">
                            <IconBtn
                                disabled={loading}
                                text={loading ? "Loading.." : edit ? "Save Changes" : "Save"}
                            />
                        </div>
                    )}
                </form>
            </div>
        </div>
    )
}

export default SubSectionModal