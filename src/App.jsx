import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Home from "./pages/Home.jsx";
import Navbar from "./components/common/Navbar.jsx";
import SignUp from './pages/SignUp.jsx'
import VerifyEmail from './pages/VerifyEmail.jsx'
import OpenRoute from './components/core/Auth/OpenRoute.jsx'
import { ToastContainer } from 'react-toastify'
import Login from './pages/Login.jsx'
import About from "./pages/About.jsx"
import ContactUs from './pages/ContactUs.jsx'
import Dashboard from './pages/Dashboard.jsx'
import PrivateRoute from './components/core/Auth/PrivateRoute.jsx'
import MyProfile from './components/core/Dashboard/MyProfile.jsx'
import { useSelector } from 'react-redux'
import EnrolledCourses from './components/core/Dashboard/EnrolledCourses.jsx'
import Error from './pages/Error.jsx'
import Cart from './components/core/Dashboard/Cart/index.jsx'
import AddCourse from './components/core/Dashboard/AddCourse/index.jsx'
import MyCourses from './components/core/Dashboard/MyCourses.jsx'
// import Instructor from './components/core/Dashboard/InstructorDashboard/Instructor.jsx'
import Catalog from './pages/Catalog.jsx'
import CourseDetails from './pages/CourseDetails.jsx'

function App() {
  const { user } = useSelector((state) => state.profile)

  return (
    <div className='w-screen min-h-screen bg-richblack-900 flex flex-col font-inter'>
      <Navbar />
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="catalog/:catalogName" element={<Catalog />} />
        <Route path="courses/:courseId" element={<CourseDetails />} />

        <Route path="signup" element={
          <OpenRoute>
            <SignUp />
          </OpenRoute>
        }
        />
        <Route
          path="login"
          element={
            <OpenRoute>
              <Login />
            </OpenRoute>
          }
        />
        <Route path='/verify-email' element={
          <OpenRoute>
            <VerifyEmail />
          </OpenRoute>
        } />
        <Route path="/about" element={<About />} />
        <Route path='/contact' element={<ContactUs />} />

        {/*  dashborad jo ki only login user ko bas dikhega */}
        <Route element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }>
          <Route path="dashboard/my-profile" element={<MyProfile />} />

          {
            // this is onlu for student that show which content show to student dashboard
            user?.accountType === "Student" && (
              <>
                <Route path="dashboard/cart" element={<Cart />} />
                <Route path='dashboard/enrolled-courses' element={<EnrolledCourses />} />
              </>
            )
          }
          {
            user?.accountType === "Instructor" && (
              <>
                <Route path="dashboard/add-course" element={<AddCourse />} />
                <Route path="dashboard/my-courses" element={<MyCourses />} />
                {/* <Route path="dashboard/instructor" element={<Instructor />} /> */}
              </>
            )
          }
        </Route>

        <Route path="*" element={<Error />} />
      </Routes>
      <ToastContainer />
    </div>
  )
}

export default App





// problem se constant value kha and kaise declear kare and usko fir update karne mai
// sabse jyada problme mujhe add course page banane mai huyi specically second page
// like backend mai run ho gya like messge dikh liya but frontend ke liye data hi set nhi kiya ye problem subsection mai ho rhi thi
// one of my mistake i also add succes false when it also success return
