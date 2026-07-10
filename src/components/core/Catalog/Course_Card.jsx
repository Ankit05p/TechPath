import React, { useEffect, useState } from 'react'
// import GetAvgRating from '../../../utils/avgRating';
// import RatingStars from '../../common/RatingStar';
import { Link } from 'react-router-dom';

const Course_Card = ({ course, Height }) => {


  const [avgReviewCount, setAvgReviewCount] = useState(0);

  useEffect(() => {
    // const count = GetAvgRating(course.ratingAndReviews);
    setAvgReviewCount(4.5);
  }, [course])



  return (
    <>
      <Link to={`/courses/${course._id}`}>
        <div className="overflow-hidden rounded-xl bg-richblack-800 border border-richblack-700 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-richblack-700">

          <img
            src={course?.thumnnail}
            alt="course thumbnail"
            className="h-[220px] w-full object-cover"
          />

          <div className="p-4">
            <h3 className="text-lg font-semibold text-richblack-5 line-clamp-2">
              {course?.courseName}
            </h3>

            <p className="mt-2 text-sm text-richblack-300">
              {course?.instructor?.firstName || "Instructor"}
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="font-semibold text-yellow-50">
                {avgReviewCount}
              </span>

              <span className="text-richblack-400 text-sm">
                ({course?.ratingAndReviews?.length || 0})
              </span>
            </div>

            <p className="mt-4 text-2xl font-bold text-yellow-50">
              ₹ {course?.price}
            </p>
          </div>

        </div>
      </Link>
    </>
  )
}

export default Course_Card