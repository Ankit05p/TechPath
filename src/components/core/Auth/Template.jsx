import React from 'react'
import { useSelector } from 'react-redux'
import SignupForm from './SignupForm';
import LoginFrom from './LoginFrom';

const Template = ({ title, description1, description2, formType }) => {

    const { loading } = useSelector((state) => state.auth);

    return (
        <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
            {
                loading ? (<div className='spinner'></div>) : (<div>
                    <div>
                        <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">{title}</h1>
                    </div>
                    <p className="mt-4 text-[1.125rem] leading-[1.625rem]">
                        <span className="text-richblack-100">{description1}</span>{" "}
                        <span className="font-edu-sa font-bold italic text-blue-100">
                            {description2}
                        </span>
                    </p>
                    {formType === "signup" ? <SignupForm/> : <LoginFrom/>}
                </div>)
            }
        </div>
    )
}

export default Template