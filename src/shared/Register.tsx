"use client";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { MdDashboard } from "react-icons/md";
import { BsPersonFill } from "react-icons/bs";
import { SiGnuprivacyguard } from "react-icons/si";
import { FaApple, FaFacebook, FaGoogle, FaSignInAlt } from "react-icons/fa";
import PurityLogo from "../icons/PurityLogo";
import Footer from "./Footer";

const Facebook = () => <FaFacebook />;
const Apple = () => <FaApple />;

const Register: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, email, password, rememberMe });
  };

  return (
    <div className="min-h-[100vh] bg-white relative overflow-hidden">
      {/* Navbar */}
      <nav className="absolute top-[1vh] left-[1vw] right-[1vw] md:left-[15vw] md:w-[70vw] rounded-[1vw] flex justify-between items-center px-[1vw] py-[1vh] bg-[#dfccccb9] shadow-sm z-30">
        {/* Logo + Title */}
        <div className="flex items-center space-x-[0.5vw]">
          <a href="/">
            <PurityLogo />
          </a>
          <span className="font-bold text-gray-800 text-[3vw] md:text-[1vw]">
            <a href="/">PURITY UI DASHBOARD</a>
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-[2vw] text-[0.9vw] font-semibold text-gray-800">
          <a href="/" className="flex items-center hover:text-blue-600">
            <MdDashboard className="mr-[0.5vw]" /> Dashboard
          </a>
          <a href="profile" className="flex items-center hover:text-blue-600">
            <BsPersonFill className="mr-[0.5vw]" /> Profile
          </a>
          <a href="#" className="flex items-center hover:text-blue-600">
            <SiGnuprivacyguard className="mr-[0.5vw]" /> Sign Up
          </a>
          <a href="login" className="flex items-center hover:text-blue-600">
            <FaSignInAlt className="mr-[0.5vw]" /> Sign In
          </a>
          <button className="text-[0.8vw] px-[1vw] py-[0.8vh] rounded-[2vw] shadow-md hover:bg-blue-700 bg-white text-black transition-colors">
            FREE DOWNLOAD
          </button>
        </div>

        {/* Mobile Menu Toggle */}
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
        <div className="absolute top-[10vh] left-0 w-full bg-white shadow-md flex flex-col items-start p-[4vw] space-y-[3vh] text-gray-800 font-semibold md:hidden z-20">
          <a href="/" className="flex items-center hover:text-blue-600 text-[4vw]">
            <MdDashboard className="mr-[2vw]" /> Dashboard
          </a>
          <a href="profile" className="flex items-center hover:text-blue-600 text-[4vw]">
            <BsPersonFill className="mr-[2vw]" /> Profile
          </a>
          <a href="#" className="flex items-center hover:text-blue-600 text-[4vw]">
            <SiGnuprivacyguard className="mr-[2vw]" /> Sign Up
          </a>
          <a href="login" className="flex items-center hover:text-blue-600 text-[4vw]">
            <FaSignInAlt className="mr-[2vw]" /> Sign In
          </a>
          <button className="px-[4vw] py-[2vh] rounded-[3vw] shadow-md hover:bg-blue-700 bg-white text-black transition-colors text-[3.5vw]">
            FREE DOWNLOAD
          </button>
        </div>
      )}

      {/* Background */}
      <div className="absolute inset-0 w-full h-full md:h-[45vh] bg-[url('signupbg.png')] bg-cover bg-no-repeat"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-start mt-[6vh] mb-[3vh] px-[4vw] md:px-[2vw]">
        {/* Header */}
        <div className="text-center text-white mb-[2vh] max-w-[90vw] md:max-w-[30vw]">
          <h1 className="text-[6vw] md:text-[2vw] font-bold">Welcome!</h1>
          <p className="text-[4vw] md:text-[1vw]">
            Use these forms to login or create a new account in your project
            for free.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-[3vw] shadow-lg p-[2vw] w-full max-w-[90vw] md:max-w-[25vw] mx-auto">
          {/* Social Login */}
          <div className="flex justify-center space-x-[2vw] ">
            <button className="flex items-center justify-center border border-gray-300 rounded-full w-[10vw] h-[10vw] md:w-[3vw] md:h-[3vw] hover:bg-gray-100 transition-colors">
              <Facebook />
            </button>
            <button className="flex items-center justify-center border border-gray-300 rounded-full w-[10vw] h-[10vw] md:w-[3vw] md:h-[3vw] hover:bg-gray-100 transition-colors">
              <Apple />
            </button>
            <button className="flex items-center justify-center border border-gray-300 rounded-full w-[10vw] h-[10vw] md:w-[3vw] md:h-[3vw] hover:bg-gray-100 transition-colors">
              <FaGoogle />
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center mb-[2vh]">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-[2vw] text-[3vw] md:text-[0.9vw] text-gray-500">
              or
            </span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSignUp} className="space-y-[2vh]">
            {/* Name */}
            <div className="flex flex-col">
              <label htmlFor="name" className="text-gray-500 text-[3vw] md:text-[0.8vw] mb-[1vh]">
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-[2vw] py-[1.5vh] text-[3vw] md:text-[0.9vw] border border-gray-300 rounded-[2vw] md:rounded-[0.5vw]"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label htmlFor="email" className="text-gray-500 text-[3vw] md:text-[0.8vw] mb-[1vh]">
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-[2vw] py-[1.5vh] text-[3vw] md:text-[0.9vw] border border-gray-300 rounded-[2vw] md:rounded-[0.5vw]"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col">
              <label htmlFor="password" className="text-gray-500 text-[3vw] md:text-[0.8vw] mb-[1vh]">
                Password
              </label>
              <input
                type="password"
                id="password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-[2vw] py-[1.5vh] text-[3vw] md:text-[0.9vw] border border-gray-300 rounded-[2vw] md:rounded-[0.5vw]"
              />
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="form-checkbox text-cyan-500 h-[3vw] w-[3vw] md:h-[1vw] md:w-[1vw] rounded border-gray-300 focus:ring-cyan-500"
                />
                <label htmlFor="rememberMe" className="ml-[1vw] text-gray-700 text-[3vw] md:text-[0.8vw]">
                  Remember me
                </label>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-cyan-500 text-white rounded-[2vw] md:rounded-[0.7vw] py-[2vh] font-semibold text-[3vw] md:text-[0.9vw] uppercase transition-transform transform hover:scale-105"
            >
              SIGN UP
            </button>
          </form>

          {/* Redirect to Login */}
          <div className="text-center mt-[2vh] text-[3vw] md:text-[0.9vw] text-gray-600">
            Already have an account?{" "}
            <a href="login" className="text-cyan-500 font-semibold hover:underline">
              Sign in
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full md:w-[50vw] md:ml-[25vw] mt-[3vh]">
        <Footer />
      </div>
    </div>
  );
};

export default Register;
