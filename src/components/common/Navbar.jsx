import React, { useState } from 'react'
import { Link, matchPath, useLocation } from "react-router-dom"
import { useSelector } from "react-redux"
import { AiOutlineMenu, AiOutlineShoppingCart } from "react-icons/ai"
import ProfileDropDown from '../core/Auth/ProfileDropDown';
import { apiConnector } from "../../services/operations/apiConnector.js";
import { categories } from "../../services/operations/apis.js";
import { useEffect } from 'react';
import { BsChevronDown } from "react-icons/bs"


const NavbarLinks = [
  {
    title: "Home",
    path: "/",
  },
  {
    title: "Catalog",
    // path: '/catalog',
  },
  {
    title: "About Us",
    path: "/about",
  },
  {
    title: "Contact Us",
    path: "/contact",
  },
];


const Navbar = () => {

  const { user } = useSelector((state) => state.profile);
  const { totalItems } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);
  const location = useLocation();

  const [ loading, setloading ] = useState(false);
  const [ subLinks, setsubLinks ] = useState([]);

  const matchRoute = (route) => {
    return matchPath({ path: route }, location.pathname);
  }
  // now make one function where we call api data

  const categoriesData = async () => {

    // setloading(true);
    // console.log("categories import",categories.CATEGORIES_API);

    try {

      const response = await apiConnector(
        {
          method: "GET",
          url: categories.CATEGORIES_API,
        }
      );
      setsubLinks(response.data.data);
      // console.log("Inside categories DATa fun")
      // console.log("response of api", response.data.data);

    } catch (error) {
      console.log("Error happen in categoryes api");
      console.log(error);

    }

    // setloading(false);
  };

  useEffect(() => {
    // console.log("inside UseEffect ");
    categoriesData();
  }, []);

  return (
    <div className={`fixed top-0 left-0 z-50 h-14 w-full flex text-white items-center justify-center border-b-[1px] border-b-richblack-700 bg-richblack-800 transition-all duration-200`}>
      <div className="flex w-11/12 max-w-maxContent items-center justify-between">
        <Link to="/">TechPath</Link>
        {/* now add nav bar */}
        <nav className='hidden md:block'>
          <ul className='flex gap-x-6 text richblack-25'>
            {
              NavbarLinks.map((link, index) => (
                <li key={index}>{
                  link.title === "Catalog" ? (
                    <div className={`group reletive flex cursor-pointer items-center gap-1 ${matchRoute("/catalog/:catalogName")
                      ? "text-yellow-25"
                      : "text-richblack-25"
                      }`}>
                      <p>{link.title}</p>
                      <BsChevronDown />
                      <div className="invisible absolute left-[45%] top-[5%] z-[1000] flex w-[200px] translate-x-[-50%] translate-y-[3em] flex-col rounded-lg bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-[1.65em] group-hover:opacity-100 lg:w-[300px]">
                        <div className="absolute left-[40%] top-0 -z-10 h-6 w-6 translate-x-[80%] translate-y-[-40%] rotate-45 select-none rounded bg-richblack-5">
                          {/* this div which make arrow type sign down of arrow sign */}
                        </div>
                        {/* is div mai ab bo sab content do to api hit se lay hai */}
                        {
                          loading ? (<p className='text-center'> Loading ....</p>) : (<div>
                            {
                              (subLinks && subLinks.length > 0) ? (

                                subLinks
                                  ?.filter((subLink) =>
                                    subLink?.courses?.length > 0
                                  )
                                  ?.map((subLink, i) => (

                                    <Link
                                      key={i}
                                      to={`/catalog/${subLink.name
                                        .split(" ")
                                        .join("-")
                                        .toLowerCase()}`}
                                        className="rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50"
                                    >
                                      <p>{subLink.name}</p>
                                    </Link>
                                  ))

                              ) : (

                                <div>No Courses Found</div>

                              )
                            }
                          </div>)
                        }
                      </div>
                    </div>
                  ) : (<div>
                    <Link to={link?.path}><p className={`${matchRoute(link?.path)
                      ? "text-yellow-25"
                      : "text-richblack-25"
                      }`}>{link.title}
                    </p></Link>
                  </div>)
                }</li>
              ))
            }
          </ul>
        </nav>
        {/* this part for login,signup, dashboard etc part now we are making our website where se how people see our web and what they see insted instructor*/}
        <div className='hidden md:flex items-center gap-x-4'>
          {
            user && user?.accountype !== "Instructor" && (
              <Link to="/dashboard/cart" className='relative cursor-pointer'>
                <AiOutlineShoppingCart className="text-2xl text-richblack-100" />
                {/* ab totalItems yadi hai to dikhao wala na dikhao */}
                {
                  totalItems > 0 && (<span className="absolute -bottom-2 -right-2 grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-richblack-600 text-center text-xs font-bold text-yellow-100">
                    {totalItems}
                  </span>)
                }
              </Link>
            )
          }
          {
            token === null && (
              <Link to="/login">
                <button className="cursor-pointer rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100">
                  Log in
                </button>
              </Link>
            )
          }
          {token === null && (
            <Link to="/signup">
              <button className="cursor-pointer rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100">
                Sign up
              </button>
            </Link>
          )}
          {
            token !== null && <ProfileDropDown/>
          }
        </div>
      </div>
    </div>
  )
}

export default Navbar