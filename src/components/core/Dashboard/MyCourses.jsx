import React from 'react'
import IconBtn from '../../common/IconBtn'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { VscAdd } from "react-icons/vsc"


const MyCourses = () => {
    const { token } = useSelector((state) => state.auth)
    const navigate = useNavigate();
    const [courses, setCourses] = useState([])

    useEffect(()=> {
        const fetchCourse = async() => {

        }
        fetchCourse();
    },[]);

    return (
        <div>
            <div className="mb-14 flex items-center justify-between">
                <h1 className="text-3xl font-medium text-richblack-5">My Courses</h1>
                <IconBtn
                    text="Add Course"
                    onclick={() => navigate("/dashboard/add-course")}
                >
                    <VscAdd />
                </IconBtn>
            </div>
        </div>
    )
}

export default MyCourses