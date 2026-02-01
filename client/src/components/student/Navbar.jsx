import React from 'react';
import { assets } from '../../assets/assets';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isCourseListPage = location.pathname.toLowerCase().includes('/course-list');

  return (
    <div className={`${isCourseListPage ? 'bg-white' : 'bg-cyan-200'} border-b border-gray-500 w-full`}>
      {/* Wrapper to center content and control max width */}
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 py-4">
        {/* Logo */}
        <Link to="/">
          <img src={assets.logo} alt="Logo" className='w-28 lg:w-32 cursor-pointer' />
        </Link>

        {/* Desktop menu */}
        <div className='hidden md:flex items-center gap-5 text-gray-500'>
          <div className='flex items-center gap-5'>
            <button>Become Educator</button> | <Link to='/my-enrollments'>My Enrollments</Link>
          </div>
          <button className='bg-blue-600 text-white px-5 py-2 rounded-full'>Create Account</button>
        </div>

        {/* Mobile menu placeholder */}
        <div className='md:hidden'>
          {/* You can add a hamburger menu here */}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
