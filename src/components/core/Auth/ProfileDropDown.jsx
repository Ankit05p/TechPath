import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { AiOutlineCaretDown } from "react-icons/ai"
import { Link, useNavigate } from 'react-router-dom'
import { VscDashboard, VscSignOut } from "react-icons/vsc"
import { logout } from '../../../services/operations/authAPI.js';
import { useRef } from 'react'

const ProfileDropDown = () => {
  const { user } = useSelector((state) => state.profile);
  const [showDetail, setShowDetail ]= useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ref = useRef(null);
  if (!user) return null

  return (
    <div>
      {/* is profile ke icon pe click karne se logout and my frofile ka option aata hai so ise button banana sahi rahega */}
      <button className="relative" onClick={() => setShowDetail(!showDetail)}>
        <div className="flex items-center mt-2 gap-x-1">
          <img
            src={user?.image}
            alt={`profile-${user?.firstName}`}
            className="aspect-square w-[30px] rounded-full object-cover"
          />
          <AiOutlineCaretDown className="text-sm text-richblack-100" />
        </div>
        {
          showDetail && (
            <div onClick={(e) => e.stopPropagation()} className="absolute top-[118%] right-0 z-[1000] divide-y-[1px] divide-richblack-700 overflow-hidden rounded-md border-[1px] border-richblack-700 bg-richblack-800"
              ref={ref}>
              <Link to="/dashboard/my-profile" onClick={() => setShowDetail(false)}>
                <div className="flex w-full items-center gap-x-1 py-[10px] px-[12px] text-sm text-richblack-100 hover:bg-richblack-700 hover:text-richblack-25">
                  <VscDashboard className="text-lg" />
                  Dashboard
                </div>
              </Link>
              <div
                onClick={() => {
                  dispatch(logout(navigate))
                  setShowDetail(false)
                }}
                className="flex w-full items-center gap-x-1 py-[10px] px-[12px] text-sm text-richblack-100 hover:bg-richblack-700 hover:text-richblack-25"
              >
                <VscSignOut className="text-lg" />
                Logout
              </div>
            </div>
          )
        }
      </button>
    </div>
  )
}

export default ProfileDropDown