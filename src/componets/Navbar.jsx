import React, { useState, useRef, useEffect } from "react";
import { FiUser, FiChevronDown, FiSearch, FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png"
const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  return (
    <nav className="w-full shadow-sm border-b bg-white">
      {/* Top Navbar */}
      <div className="max-w-[1300px] mx-auto flex items-center justify-between py-4 px-4 lg:px-0">

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <FiX /> : <FiMenu />}
        </button>

        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Pharmacy Logo" className="w-28" />
        </Link>

        {/* Search Bar Desktop */}
        <div className="hidden md:flex flex-1 mx-6">
          <div className="relative w-full">
            <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500 text-xl" />
            <input
              type="text"
              placeholder="Search for Services"
              className="w-full border border-gray-300 rounded-full py-2 px-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="ml-3 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700">
            Search
          </button>
        </div>

        {/* Right Section */}
        <div className="hidden md:flex items-center space-x-6 text-gray-700">
          <div className="flex items-center cursor-pointer hover:text-blue-600">
            <FiUser className="text-xl mr-1" />
            <span>Hello</span>
          </div>
        </div>
      </div>

      {/* Search Bar Mobile */}
      <div className="px-4 pb-3 md:hidden">
        <div className="relative w-full">
          <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-500 text-xl" />
          <input
            type="text"
            placeholder="Search for Medicine"
            className="w-full border border-gray-300 rounded-full py-2 px-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Bottom Menu */}
      <div className="w-full bg-white border-t">
        <div className="max-w-[1300px] mx-auto  items-center justify-center gap-6 py-3 px-4 lg:px-0 text-gray-700 text-[15px] font-medium hidden md:flex">
                    <Link to="/services" className="hover:text-blue-600">Services</Link>
          <Link to="/contactus" className="hover:text-blue-600">Contact Us</Link>
          <Link to="/aboutus" className="hover:text-blue-600">About Us</Link>

          <Link to="/healthblog" className="hover:text-blue-600">Health Blog</Link>
<div className="flex items-center gap-1 cursor-pointer relative">


</div>
        </div>

    

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden border-t px-4 py-3 space-y-3 bg-white">
                        <Link to="/services" className="block">Services</Link>
            <Link to="/contactus" className="block">Contact Us</Link>
            <Link to="/aboutus" className="block">About Us</Link>

            <Link to="/healthblog" className="block">Health Blog</Link>

      

          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
