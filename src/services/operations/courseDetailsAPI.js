import { apiConnector } from "./apiConnector";
import { courseEndpoints } from "./apis";
import { setLoading } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";
import axios from "axios";
const {
    COURSE_DETAILS_API,
    COURSE_CATEGORIES_API,
    GET_ALL_COURSE_API,
    CREATE_COURSE_API,
    EDIT_COURSE_API,
    CREATE_SECTION_API,
    CREATE_SUBSECTION_API,
    UPDATE_SECTION_API,
    UPDATE_SUBSECTION_API,
    DELETE_SECTION_API,
    DELETE_SUBSECTION_API,
    GET_ALL_INSTRUCTOR_COURSES_API,
    DELETE_COURSE_API,
    GET_FULL_COURSE_DETAILS_AUTHENTICATED,
    CREATE_RATING_API,
    LECTURE_COMPLETION_API,
} = courseEndpoints


export const fetchCourseCategories = async () => {
    let result = [];
    try {
        const response = await apiConnector({
            method: "GET",
            url: COURSE_CATEGORIES_API,
        })
        if (!response?.data?.success) {
            throw new Error("Could Not Fetch Course Categories")
        }
        result = response?.data?.data
    } catch (error) {
        toast.error(error.message)
    }
    return result;
}


export const addCourseDetails = async (data, token, dispatch) => {
    let result = null;
    const toastId = toast.loading("Loading...")
    try {
        const response = await apiConnector({
            method: "POST",
            url: CREATE_COURSE_API,
            bodyData: data,
            headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}`,
            },
        })
        if (!response?.data?.success) {
            toast.dismiss(toastId)
            throw new Error("Could Not Add Course Details")
        }
        toast.success("Course Details Added Successfully")
        result = response?.data?.data;
        toast.dismiss(toastId)
    } catch (error) {
        toast.error(error.message)
    }
    return result;
}


export const editCourseDetails = async (data, token) => {
    let result = null
    const toastId = toast.loading("Loading...")
    try {
        const response = await apiConnector({
            method: "POST",
            url: EDIT_COURSE_API,
            bodyData: data,
            headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${token}`,
            }
        })
        if (!response?.data?.success) {
            throw new Error("Could Not Update Course Details")
        }
        toast.success("Course Details Updated Successfully")
        result = response?.data?.data
    } catch (error) {
        toast.error(error.message)
    }
    toast.dismiss(toastId)
    return result
}

export const fetchCourseDetails = async (courseId) => {
    const toastId = toast.loading("Loading...")
    let result = null
    try {
        const response = await apiConnector({
            method: "POST",
            url: COURSE_DETAILS_API,
            bodyData: {
                courseId: courseId,
            }
        })
        if (!response.data.success) {
            throw new Error(response.data.message)
        }
        result = response.data
    } catch (error) {
        result = error.response.data
    }
    toast.dismiss(toastId)
    return result
}


export const createSection = async (data, token) => {
    let result = null;
    const toastId = toast.loading("Loading...")
    try {
        const response = await apiConnector({
            method: "POST",
            url: CREATE_SECTION_API,
            bodyData: data,
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
        if (!response?.data?.success) {
            throw new Error("Could Not Create Section")
        }
        toast.success("Course Section Created")
        result = response?.data?.updatedCourse;
    } catch (error) {
        toast.error(error.message)
    }
    toast.dismiss(toastId)
    return result;
}


export const deleteSection = async (data, token) => {
    let result = null
    const toastId = toast.loading("Loading...")
    try {
        const response = await apiConnector({
            method: "POST",
            url: DELETE_SECTION_API,
            bodyData: data,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        if (!response?.data?.success) {
            throw new Error("Could Not Delete Section")
        }
        toast.success("Course Section Deleted")
        result = response?.data?.data
    } catch (error) {
        toast.error(error.message)
    }
    toast.dismiss(toastId)
    return result
}

export const createSubSection = async (data, token) => {
    let result = null
    const toastId = toast.loading("Loading...")
    try {
        const response = await axios.post(
            CREATE_SUBSECTION_API,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        if (!response?.data?.success) {
            throw new Error("Could Not Add Lecture");
        }
        toast.success("Lecture Added");
        result = response?.data?.data;
    } catch (error) {
        toast.error(
            error.response?.data?.message || error.message
        );
    }
    toast.dismiss(toastId)
    return result
}

export const updateSection = async (data, token) => {
    let result = null
    const toastId = toast.loading("Loading...");
    try {
        const response = await apiConnector({
            method: "POST",
            url: UPDATE_SECTION_API,
            bodyData: data,         // ✅ fixed bug here (was: bodyData, data,)
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        if (!response?.data?.success) {
            throw new Error("Could Not Update Section")
        }
        toast.success("Course Section Updated")
        result = response?.data?.data
    } catch (error) {
        toast.error(error.message)
    }
    toast.dismiss(toastId)
    return result
}


export const deleteSubSection = async (data, token) => {
    let result = null
    const toastId = toast.loading("Loading...")
    try {
        const response = await apiConnector({
            method: "POST",
            url: DELETE_SUBSECTION_API,
            bodyData: data,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        if (!response?.data?.success) {
            throw new Error("Could Not Delete Lecture")
        }
        toast.success("Lecture Deleted")
        result = response?.data?.data
    } catch (error) {
        toast.error(error.message)
    }
    toast.dismiss(toastId)
    return result
}