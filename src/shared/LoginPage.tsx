import React, { useState } from "react";
import { BsPersonFill } from "react-icons/bs";
import PurityLogo from "../icons/PurityLogo";
import { MdDashboard } from "react-icons/md";
import { SiGnuprivacyguard } from "react-icons/si";
import { FaSignInAlt } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi"; // menu icons
import Footer from "./Footer";

const LoginPage: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex h-screen relative">
      {/* Background image for mobile screens */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-center md:hidden"
        style={{ backgroundImage: "url('/signInImage.png')" }}
      />

      {/* Left Section - Login Form */}
      <div className="w-full md:w-[50vw] flex items-center justify-center p-[2vw] relative z-10">
        <div className="w-full max-w-[90%] md:max-w-[30vw] bg-white/80 backdrop-blur-md p-[2vw] rounded-[1vw] shadow-md">
          {/* Logo + Nav */}
          <nav className="absolute top-0 w-[90%] md:left-[10vw] md:w-[70vw] rounded-[1vw] -mt-[17vh] flex justify-between items-center p-[1vw] bg-[#dfccccb9] shadow-sm z-30">
            <div className="flex items-center space-x-[0.5vw]">
              <a href="/">
                <PurityLogo />
              </a>
              <span className="font-bold text-gray-800 text-[3vw] md:text-[1vw]">
                <a href="/">PURITY UI DASHBOARD</a>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-[1.5vw] text-gray-600 text-[0.9vw] font-semibold">
              <a href="/" className="flex items-center hover:text-blue-600">
                <MdDashboard /> Dashboard
              </a>
              <a href="profile" className="flex items-center hover:text-blue-600">
                <BsPersonFill className="mr-[0.5vw]" /> Profile
              </a>
              <a href="signup" className="flex items-center hover:text-blue-600">
                <SiGnuprivacyguard /> Sign Up
              </a>
              <a href="#" className="flex items-center hover:text-blue-600">
                <FaSignInAlt /> Sign In
              </a>
              <button
                className="text-white text-[0.8vw] px-[1.2vw] py-[0.6vh] rounded-full shadow-md hover:bg-blue-700 transition-colors"
                style={{
                  background:
                    "linear-gradient(81.62deg, #313860 2.25%, #151928 79.87%)",
                }}
              >
                FREE DOWNLOAD
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-800 text-[6vw]"
              >
                {isOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>
          </nav>

          {/* Mobile Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-[10vh] left-0 w-full bg-white shadow-md rounded-[1vw] p-[4vw] flex flex-col space-y-[2vh] text-gray-700 z-50 md:hidden">
              <a href="/" className="flex items-center hover:text-blue-600">
                <MdDashboard /> Dashboard
              </a>
              <a href="profile" className="flex items-center hover:text-blue-600">
                <BsPersonFill className="mr-[2vw]" /> Profile
              </a>
              <a href="signup" className="flex items-center hover:text-blue-600">
                <SiGnuprivacyguard /> Sign Up
              </a>
              <a href="#" className="flex items-center hover:text-blue-600">
                <FaSignInAlt /> Sign In
              </a>
              <button
                className="text-white text-[4vw] px-[6vw] py-[2vh] rounded-full shadow-md hover:bg-blue-700 transition-colors"
                style={{
                  background:
                    "linear-gradient(81.62deg, #313860 2.25%, #151928 79.87%)",
                }}
              >
                FREE DOWNLOAD
              </button>
            </div>
          )}

          {/* Login Box */}
          <div className="mt-[12vh]">
            <h2 className="text-[5vw] md:text-[1.5vw] font-medium text-teal-600 mb-[2vh]">
              Welcome Back
            </h2>
            <p className="text-gray-600 mb-[3vh] text-[3.5vw] md:text-[0.9vw]">
              Enter your email and password to sign in
            </p>
            <form>
              <div className="mb-[2vh]">
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full p-[3vw] md:p-[1vw] border border-gray-300 rounded-[2vw] md:rounded-[0.7vw] focus:outline-none focus:ring-[0.5vw] md:focus:ring-[0.3vw] focus:ring-teal-500 text-[3.5vw] md:text-[0.9vw]"
                />
              </div>
              <div className="mb-[2vh]">
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-[3vw] md:p-[1vw] border border-gray-300 rounded-[2vw] md:rounded-[0.7vw] focus:outline-none focus:ring-[0.5vw] md:focus:ring-[0.3vw] focus:ring-teal-500 text-[3.5vw] md:text-[0.9vw]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-500 text-white p-[3vw] md:p-[1vw] rounded-[2vw] md:rounded-[0.7vw] hover:bg-teal-600 transition text-[4vw] md:text-[1vw]"
              >
                Sign In
              </button>
            </form>
            <p className="text-center text-teal-500 mt-[2vh] text-[3.5vw] md:text-[0.9vw]">
              Don’t have an account?{" "}
              <a href="signup" className="underline">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Desktop Background Image */}
      <div className="hidden md:block w-[50vw] relative">
        <div
          className="absolute inset-0 bg-no-repeat bg-right-top bg-cover mb-[12vh] rounded-bl-[1vw]"
          style={{ backgroundImage: "url('/signInImage.png')" }}
        />
        <div className="absolute bottom-[2vh] w-full text-center z-40">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
