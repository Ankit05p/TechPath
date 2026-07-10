import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FaCheck } from "react-icons/fa"
import CourseInformationForm from './CourseInformation/CourseInformationForm'
import CourseBuilderForm from './CourseBuilderForm/CourseBuilderForm'
import { setStep } from '../../../../redux/slices/courseSlice'
import PublishCourse from './PublishCourse/index.jsx'

const steps = [
    {
        id: 1,
        title: "Course Information",
    },
    {
        id: 2,
        title: "Course Builder",
    },
    {
        id: 3,
        title: "Publish",
    },
]


const RenderSteps = () => {
    const { step } = useSelector((state) => state.course);
    const dispatch = useDispatch();

    // useEffect(() => {
    //     dispatch(setStep(1));
    // }, [])

    return (
        <div>
            <div className="relative mb-2 flex w-full items-center justify-between">
                {steps.map((item, index) => (
                    <React.Fragment key={item.id}>

                        {/* Step Circle + Title */}
                        <div className="flex flex-col items-center">
                            <button
                                className={`grid h-[34px] w-[34px] place-items-center rounded-full border-[1px]
          ${step === item.id
                                        ? "border-yellow-50 bg-yellow-900 text-yellow-50"
                                        : "border-richblack-700 bg-richblack-800 text-richblack-300"
                                    }
          ${step > item.id
                                        ? "border-yellow-50 bg-yellow-50 text-richblack-900"
                                        : ""
                                    }`}
                            >
                                {step > item.id ? (
                                    <FaCheck className="font-bold" />
                                ) : (
                                    item.id
                                )}
                            </button>

                            <p
                                className={`mt-2 text-sm ${step >= item.id
                                        ? "text-richblack-5"
                                        : "text-richblack-500"
                                    }`}
                            >
                                {item.title}
                            </p>
                        </div>

                        {/* Connecting Line */}
                        {index !== steps.length - 1 && (
                            <div
                                className={`mx-2 flex-1 border-b-2 border-dashed ${step > item.id
                                        ? "border-yellow-50"
                                        : "border-richblack-500"
                                    }`}
                            />
                        )}
                    </React.Fragment>
                ))}
            </div>
            {/* <div className="relative mb-16 flex w-full select-none justify-between">
                {steps.map((item) => (
                    <div key={item.id}>
                        <div
                            className="flex min-w-[130px] flex-col items-center gap-y-2"
                            
                        >

                            <p
                                className={`text-sm ${step >= item.id ? "text-richblack-5" : "text-richblack-500"
                                    }`}
                            >
                                {item.title}
                            </p>
                        </div>

                    </div>
                ))}
            </div> */}
            {step === 1 && <CourseInformationForm />}
            {step === 2 && <CourseBuilderForm />}
            {step == 3 && <PublishCourse/>}
        </div>
    )
}

export default RenderSteps