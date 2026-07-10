import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { HiOutlineCurrencyRupee } from "react-icons/hi"
import { toast } from 'react-toastify'
import { MdNavigateNext } from "react-icons/md"
import { fetchCourseCategories } from "../../../../../services/operations/courseDetailsAPI"
import { useEffect } from 'react'
import IconBtn from '../../../../common/IconBtn'
import Upload from "../Uplaod.jsx"
import { useDispatch, useSelector } from 'react-redux'
import { addCourseDetails } from '../../../../../services/operations/courseDetailsAPI'
import { setCourse } from '../../../../../redux/slices/courseSlice.js'
import { setStep } from '../../../../../redux/slices/courseSlice.js'

const CourseInformationForm = () => {
    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors },
    } = useForm();
    const [loading, setLoading] = useState(false);
    const [courseCategories, setCourseCategories] = useState([])
    const { token } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const { course } = useSelector((state) => state.course);
    const {step} = useSelector((state)=>state.course);

    useEffect(() => {
        const getCategories = async () => {
            setLoading(true)
            const categories = await fetchCourseCategories()
            if (categories.length > 0) {
                // console.log("categories", categories)
                setCourseCategories(categories)
            }
            setLoading(false)
        }
        // if form is in edit mode
        // if (editCourse) {
        //     // console.log("data populated", editCourse)
        //     setValue("courseTitle", course.courseName)
        //     setValue("courseShortDesc", course.courseDescription)
        //     setValue("coursePrice", course.price)
        //     setValue("courseTags", course.tag)
        //     setValue("courseBenefits", course.whatYouWillLearn)
        //     setValue("courseCategory", course.category)
        //     setValue("courseRequirements", course.instructions)
        //     setValue("courseImage", course.thumbnail)
        // }
        getCategories()

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("courseName", data.courseTitle)
        formData.append("courseDescription", data.courseShortDesc)
        formData.append("price", data.coursePrice)
        formData.append("category", data.courseCategory)
        formData.append("thumbnailImage", data.courseImage)
        formData.append("whatYouWillLearn", data.courseBenefits)
        formData.append("status", "Draft")
        setLoading(true);
        // matlab ab second page pe jao
        // console.log("before addCourse call");
        const result = await addCourseDetails(formData, token,dispatch)
        // setLoading(false)
        // console.log("result is ",result);
        if (result) {
            // console.log("inside result condition",result);
            dispatch(setStep(2))
            console.log("step value is ",step);
            dispatch(setCourse(result))
        }
    }
    // onSubmit={handleSubmit(onSubmit)}

    return (
        <form  onSubmit={handleSubmit(onSubmit)} className="space-y-8 rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6" >
            {/* course title part  */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseTitle">
                    Course Title <sup className="text-pink-200">*</sup>
                </label>
                <input
                    id="courseTitle"
                    placeholder="Enter Course Title"
                    {...register("courseTitle", { required: true })}
                    className="form-style w-full bg-richblack-600 rounded-md"
                />
                {/* {errors.courseTitle && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        Course title is required
                    </span>
                )} */}
            </div>
            {/* discription part */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseShortDesc">
                    Course Short Description <sup className="text-pink-200">*</sup>
                </label>
                <textarea
                    id="courseShortDesc"
                    placeholder="Enter Description"
                    {...register("courseShortDesc", { required: true })}
                    className="form-style resize-x-none min-h-[130px] w-full bg-richblack-600 rounded-md"
                />
                {/* {errors.courseShortDesc && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        Course Description is required
                    </span>
                )} */}
            </div>
            {/* now add price section */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="coursePrice">
                    Course Price <sup className="text-pink-200">*</sup>
                </label>
                <div className="relative">
                    <input
                        id="coursePrice"
                        placeholder="Enter Course Price"
                        {...register("coursePrice", {
                            required: true,
                            valueAsNumber: true,
                            pattern: {
                                value: /^(0|[1-9]\d*)(\.\d+)?$/,
                            },
                        })}
                        className="form-style w-full !pl-12  bg-richblack-600 rounded-md"
                    />
                    <HiOutlineCurrencyRupee className="absolute left-3 top-1/2 inline-block -translate-y-1/2 text-2xl text-richblack-400" />
                </div>
                {/* {errors.coursePrice && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        Course Price is required
                    </span>
                )} */}
            </div>
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseCategory">
                    Course Category <sup className="text-pink-200">*</sup>
                </label>
                <select
                    {...register("courseCategory", { required: true })}
                    defaultValue=""
                    id="courseCategory"
                    className="form-style w-full bg-richblack-600 rounded-md"
                >
                    <option value="" disabled>
                        Choose a Category
                    </option>
                    {!loading &&
                        courseCategories?.map((category, indx) => (
                            <option key={indx} value={category?._id}>
                                {category?.name}
                            </option>
                        ))}
                </select>
                {/* {errors.courseCategory && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        Course Category is required
                    </span>
                )} */}
            </div>
            {/*  now add thumbled frist upload image than show on screen */}
            <Upload
                name="courseImage"
                label="Course Thumbnail"
                register={register}
                setValue={setValue}
                errors={errors}
                // editData={editCourse ? course?.thumbnail : null
                editData={null}
            />

            {/* add benifits part */}
            <div className="flex flex-col space-y-2">
                <label className="text-sm text-richblack-5" htmlFor="courseBenefits">
                    Benefits of the course <sup className="text-pink-200">*</sup>
                </label>
                <textarea
                    id="courseBenefits"
                    placeholder="Enter benefits of the course"
                    {...register("courseBenefits", { required: true })}
                    className="form-style resize-x-none min-h-[130px] w-full bg-richblack-600 rounded-md"
                />
                {/* {errors.courseBenefits && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        Benefits of the course is required
                    </span>
                )} */}
            </div>
            {/* Requirements/Instructions
            <RequirementsField
                name="courseRequirements"
                label="Requirements/Instructions"
                register={register}
                setValue={setValue}
                errors={errors}
                getValues={getValues}
            /> */}
            {/* Next Button */}
            <div className="flex justify-end gap-x-2">
                {/* {editCourse && (
                    <button
                        onClick={() => dispatch(setStep(2))}
                        disabled={loading}
                        className={`flex cursor-pointer items-center gap-x-2 rounded-md bg-richblack-300 py-[8px] px-[20px] font-semibold text-richblack-900`}
                    >
                        Continue Wihout Saving
                    </button>
                )} */}
                <IconBtn
                    disabled={loading}
                    // text={!editCourse ? "Next" : "Save Changes"}
                    text={"Next"}
                >
                    <MdNavigateNext />
                </IconBtn>
            </div>
        </form>
    )
}

export default CourseInformationForm