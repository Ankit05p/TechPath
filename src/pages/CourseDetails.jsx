import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { fetchCourseDetails } from '../services/operations/courseDetailsAPI';
import ConfirmmationModal from '../components/common/ConfirmmationModal';
import { BiInfoCircle } from "react-icons/bi"
import { HiOutlineGlobeAlt } from "react-icons/hi"
import { MdOutlineStarPurple500, MdOutlineStarHalf, MdOutlineStarOutline } from "react-icons/md"
import { Link } from 'react-router-dom';
// import { ReactMarkdown } from "react-markdown/lib/react-markdown"
import ReactMarkdown from "react-markdown";
import Footer from '../components/common/Footer';
// import RatingStar from "../components/commona/RatingStar.jsx"
// import CourseAccordionBar from "../components/core/Course/CourseAccordionBar"
// import CourseDetailsCard from "../components/core/Course/CourseDetailsCard"
// import { formatDate } from "../services/formatDate"
// import GetAvgRating from "../utils/avgRating"
import { buyCourse } from '../services/operations/StudentFetApi';

// ─── Inline RatingStars (remove once you uncomment the real one) ───────────────
const RatingStars = ({ Review_Count = 0, Star_Size = 20 }) => {
    const fullStars = Math.floor(Review_Count);
    const hasHalf = Review_Count - fullStars >= 0.5;
    return (
        <div className="flex items-center gap-[1px]">
            {[...Array(5)].map((_, i) => {
                if (i < fullStars)
                    return <MdOutlineStarPurple500 key={i} size={Star_Size} className="text-yellow-25" />;
                if (i === fullStars && hasHalf)
                    return <MdOutlineStarHalf key={i} size={Star_Size} className="text-yellow-25" />;
                return <MdOutlineStarOutline key={i} size={Star_Size} className="text-richblack-400" />;
            })}
        </div>
    );
};

// ─── Inline formatDate (remove once you uncomment the real one) ────────────────
const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
        year: "numeric", month: "long", day: "numeric",
        hour: "2-digit", minute: "2-digit",
    });
};

// ─── Inline CourseAccordionBar (remove once you uncomment the real one) ────────
const CourseAccordionBar = ({ course, isActive, handleActive }) => {
    const isOpen = isActive.includes(course._id);
    return (
        <div className="overflow-hidden border border-solid border-richblack-600 bg-richblack-700 last:mb-0">
            <div
                className="flex cursor-pointer items-start justify-between bg-opacity-20 px-7 py-6 transition-[0.3s]"
                onClick={() => handleActive(course._id)}
            >
                <div className="flex items-center gap-2">
                    <span className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}>
                        ▼
                    </span>
                    <p className="text-richblack-5">{course?.sectionName}</p>
                </div>
                <div className="flex gap-3 text-yellow-25">
                    <span>{course?.subSection?.length} lecture(s)</span>
                </div>
            </div>
            {isOpen && (
                <div className="px-7 py-4 bg-richblack-900">
                    {course?.subSection?.map((sub, i) => (
                        <div key={i} className="flex items-center gap-2 py-2 text-richblack-50 border-b border-richblack-600 last:border-0">
                            <span>▶</span>
                            <span>{sub?.title}</span>
                            {sub?.timeDuration && sub.timeDuration !== "undefined" && (
                                <span className="ml-auto text-richblack-400 text-sm">{sub.timeDuration}</span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ─── Inline CourseDetailsCard (remove once you uncomment the real one) ─────────
const CourseDetailsCard = ({ course, setConfirmationModal, handleBuyCourse }) => {
    return (
        <div className="flex flex-col gap-4 rounded-lg bg-richblack-700 p-4 text-richblack-5">
            <img
                src={course?.thumnnail || course?.thumbnail}
                alt="Course Thumbnail"
                className="w-full rounded-lg object-cover"
            />
            <p className="text-3xl font-semibold">Rs. {course?.price}</p>
            <button
                className="w-full rounded-lg bg-yellow-50 py-3 font-semibold text-richblack-900 hover:bg-yellow-25 transition cursor-pointer"
                onClick={handleBuyCourse}
            >
                Buy Now
            </button>
            <button className="w-full rounded-lg bg-richblack-800 py-3 font-semibold text-richblack-5 hover:bg-richblack-900 transition cursor-pointer">
                Add to Cart
            </button>
            <p className="text-center text-sm text-richblack-300">30-Day Money-Back Guarantee</p>
            <div>
                {/* <p className="text-richblack-5 font-semibold">This Course Includes -</p> */}
            </div>
            <button className="flex items-center gap-2 text-yellow-25">
                <span>🔗</span> Share
            </button>
        </div>
    );
};

const CourseDetails = () => {
    const { user } = useSelector((state) => state.profile);
    const { token } = useSelector((state) => state.auth);
    const { loading } = useSelector((state) => state.profile);
    const { paymentLoading } = useSelector((state) => state.course)
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { courseId } = useParams();

    const [response, setResponse] = useState(null)
    const [confirmationModal, setConfirmationModal] = useState(null)
    const [avgReviewCount, setAvgReviewCount] = useState(0)

    useEffect(() => {
        const getCourseDetails = async () => {
            try {
                const res = await fetchCourseDetails(courseId);
                setResponse(res);
                console.log("res come in courseDetail page", res);
            } catch (error) {
                console.log("Could not fetch course details");
            }
        };

        getCourseDetails();
    }, [courseId]);

    // useEffect(() => {
    //     const count = GetAvgRating(response?.data?.courseDetails.ratingAndReviews)
    //     setAvgReviewCount(count)
    // }, [response])

    // ── inline avg rating calc (remove once you uncomment GetAvgRating) ──────────
    useEffect(() => {
        if (!response?.data?.ratingAndReviews?.length) return;
        const total = response.data.ratingAndReviews.reduce((acc, r) => acc + (r.rating || 0), 0);
        setAvgReviewCount((total / response.data.ratingAndReviews.length).toFixed(1));
    }, [response]);

    const [isActive, setIsActive] = useState(Array(0))
    const handleActive = (id) => {
        // console.log("called", id)
        setIsActive(
            !isActive.includes(id)
                ? isActive.concat([id])
                : isActive.filter((e) => e != id)
        )
    }
    const [totalNoOfLectures, setTotalNoOfLectures] = useState(0)
    useEffect(() => {
        let lectures = 0
        // FIX: API returns data directly, not data.courseDetails
        response?.data?.courseContent?.forEach((sec) => {
            lectures += sec.subSection.length || 0
        })
        setTotalNoOfLectures(lectures)
    }, [response])

    if (loading || !response) {
        return (
            <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
                <div className="spinner"></div>
            </div>
        )
    }
    if (!response.success) {
        return <div>Error loading course</div>
    }

    // FIX: API returns response.data directly (no courseDetails nesting)
    const {
        _id: course_id,
        courseName,
        courseDescription,
        // FIX: backend has typo "thumnnail"
        thumnnail: thumbnail,
        price,
        whatYouWillLearn,
        courseContent,
        ratingAndReviews,
        instructor,
        // FIX: API returns "StudentsEnrolled" (capital S)
        StudentsEnrolled: studentsEnrolled,
        createdAt,
        category,
    } = response.data

    const handleBuyCourse = () => {
        // console.log("inside handleCourse",token);
        if (token) {
            buyCourse(token, courseId, user, navigate, dispatch)
            return
        }
        setConfirmationModal({
            text1: "You are not logged in!",
            text2: "Please login to Purchase Course.",
            btn1Text: "Login",
            btn2Text: "Cancel",
            btn1Handler: () => navigate("/login"),
            btn2Handler: () => setConfirmationModal(null),
        })
    }

    return (
        <div className='mt-5'>
            <div className={`relative w-full bg-richblack-800`}>
                {/* Hero Section */}
                <div className="mx-auto box-content px-4 lg:w-[1260px] 2xl:relative ">
                    <div className="mx-auto grid min-h-[450px] max-w-maxContentTab justify-items-center py-8 lg:mx-0 lg:justify-items-start lg:py-0 xl:max-w-[810px]">

                        {/* ── Breadcrumb ── */}
                        <div className="flex items-center gap-2 text-sm text-richblack-300 pt-6">
                            <Link to="/" className="hover:text-richblack-100">Home</Link>
                            <span>/</span>
                            <span>Learning</span>
                            <span>/</span>
                            <Link
                                to={`/catalog/${category?.name?.toLowerCase().replace(/\s+/g, "-")}`}
                                className="text-yellow-25 hover:underline"
                            >
                                {category?.name}
                            </Link>
                        </div>

                        <div className="relative block max-h-[30rem] lg:hidden">
                            <div className="absolute bottom-0 left-0 h-full w-full shadow-[#161D29_0px_-64px_36px_-28px_inset]"></div>
                            <img
                                src={thumbnail}
                                alt="course thumbnail"
                                className="aspect-auto w-full"
                            />
                        </div>
                        <div
                            className={`z-30 my-5 flex flex-col justify-center gap-4 py-5 text-lg text-richblack-5`}
                        >
                            <div>
                                <p className="text-4xl font-bold text-richblack-5 sm:text-[42px]">
                                    {courseName}
                                </p>
                            </div>
                            <p className={`text-richblack-200`}>{courseDescription}</p>
                            <div className="text-md flex flex-wrap items-center gap-2">
                                <span className="text-yellow-25">{avgReviewCount}</span>
                                {/* <RatingStars Review_Count={avgReviewCount} Star_Size={24} /> */}
                                <RatingStars Review_Count={Number(avgReviewCount)} Star_Size={24} />
                                <span>{`(${ratingAndReviews?.length} reviews)`}</span>
                                {/* FIX: using StudentsEnrolled aliased to studentsEnrolled */}
                                <span>{`${studentsEnrolled?.length} students enrolled`}</span>
                            </div>
                            <div>
                                <p className="">
                                    Created By {`${instructor.firstName} ${instructor.lastName}`}
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-5 text-lg">
                                <p className="flex items-center gap-2">
                                    {" "}
                                    {/* <BiInfoCircle /> Created at {formatDate(createdAt)} */}
                                    <BiInfoCircle /> Created at {formatDate(createdAt)}
                                </p>
                                <p className="flex items-center gap-2">
                                    {" "}
                                    <HiOutlineGlobeAlt /> English
                                </p>
                            </div>
                        </div>
                        <div className="flex w-full flex-col gap-4 border-y border-y-richblack-500 py-4 lg:hidden">
                            <p className="space-x-3 pb-4 text-3xl font-semibold text-richblack-5">
                                Rs. {price}
                            </p>
                            <button className=" yellowButton bg-yellow-50 text-richblack-900" onClick={handleBuyCourse}>
                                Buy Now
                            </button>
                            <button className="blackButton bg-richblack-5">Add to Cart</button>
                        </div>
                    </div>
                    {/* Courses Card */}
                    <div className="right-[5rem] top-[60px] mx-auto hidden min-h-[600px] w-1/3 max-w-[410px] translate-y-24 md:translate-y-0 lg:absolute lg:block">
                        {/* <CourseDetailsCard
                            course={response?.data?.courseDetails}
                            setConfirmationModal={setConfirmationModal}
                            handleBuyCourse={handleBuyCourse}
                        /> */}
                        <CourseDetailsCard
                            course={response?.data}
                            setConfirmationModal={setConfirmationModal}
                            handleBuyCourse={handleBuyCourse}
                        />
                    </div>
                </div>
            </div>
            <div className="mx-auto box-content px-4 text-start text-richblack-5 lg:w-[1260px]">
                <div className="mx-auto max-w-maxContentTab lg:mx-0 xl:max-w-[810px]">
                    {/* What will you learn section */}
                    <div className="my-8 border border-richblack-600 p-8">
                        <p className="text-3xl font-semibold">What you'll learn</p>
                        <div className="mt-5">
                            <ReactMarkdown>{whatYouWillLearn}</ReactMarkdown>
                        </div>
                    </div>

                    {/* Course Content Section */}
                    <div className="max-w-[830px] ">
                        <div className="flex flex-col gap-3">
                            <p className="text-[28px] font-semibold">Course Content</p>
                            <div className="flex flex-wrap justify-between gap-2">
                                <div className="flex gap-2">
                                    <span>
                                        {courseContent.length} {`section(s)`}
                                    </span>
                                    <span>
                                        {totalNoOfLectures} {`lecture(s)`}
                                    </span>
                                    {/* FIX: totalDuration doesn't exist in API — removed/kept optional */}
                                    <span>{response.data?.totalDuration} total length</span>
                                </div>
                                <div>
                                    <button
                                        className="text-yellow-25"
                                        onClick={() => setIsActive([])}
                                    >
                                        Collapse all sections
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Course Details Accordion */}
                        {/* <div className="py-4">
                            {courseContent?.map((course, index) => (
                                <CourseAccordionBar
                                    course={course}
                                    key={index}
                                    isActive={isActive}
                                    handleActive={handleActive}
                                />
                            ))}
                        </div> */}
                        <div className="py-4">
                            {courseContent?.map((course, index) => (
                                <CourseAccordionBar
                                    course={course}
                                    key={index}
                                    isActive={isActive}
                                    handleActive={handleActive}
                                />
                            ))}
                        </div>

                        {/* Author Details */}
                        <div className="mb-12 py-4">
                            <p className="text-[28px] font-semibold">Author</p>
                            <div className="flex items-center gap-4 py-4">
                                <img
                                    src={
                                        instructor.image
                                            ? instructor.image
                                            : `https://api.dicebear.com/5.x/initials/svg?seed=${instructor.firstName} ${instructor.lastName}`
                                    }
                                    alt="Author"
                                    className="h-14 w-14 rounded-full object-cover"
                                />
                                <p className="text-lg">{`${instructor.firstName} ${instructor.lastName}`}</p>
                            </div>
                            {/* FIX: API returns "additionalDetail" not "additionalDetails" */}
                            <p className="text-richblack-50">
                                {instructor?.additionalDetail?.about}
                            </p>
                        </div>

                        {/* Reviews Section */}
                        {ratingAndReviews?.length > 0 && (
                            <div className="mb-12">
                                <p className="text-[28px] font-semibold text-center mb-6">
                                    Reviews from other learners
                                </p>
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {ratingAndReviews.map((review, index) => (
                                        <div key={index} className="rounded-lg border border-richblack-600 bg-richblack-700 p-4 flex flex-col gap-3">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src={
                                                        review?.user?.image ||
                                                        `https://api.dicebear.com/5.x/initials/svg?seed=${review?.user?.firstName} ${review?.user?.lastName}`
                                                    }
                                                    alt="reviewer"
                                                    className="h-10 w-10 rounded-full object-cover"
                                                />
                                                <div>
                                                    <p className="font-semibold text-richblack-5">
                                                        {review?.user?.firstName} {review?.user?.lastName}
                                                    </p>
                                                    <p className="text-sm text-richblack-400">{review?.course?.courseName}</p>
                                                </div>
                                            </div>
                                            <p className="text-richblack-100 text-sm line-clamp-3">{review?.review}</p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-yellow-25 font-semibold">{review?.rating?.toFixed(1)}</span>
                                                <RatingStars Review_Count={review?.rating} Star_Size={16} />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
            {confirmationModal && <ConfirmmationModal modalData={confirmationModal} />}
        </div>
    )
}

export default CourseDetails