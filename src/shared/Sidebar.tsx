import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import {
  FaHome,
  FaTable,
  FaFileInvoiceDollar,
  FaUser,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";
import { MdTranslate } from "react-icons/md";
import PurityLogo from "../icons/PurityLogo";
import { FaCircleQuestion } from "react-icons/fa6";

const menuItems = [
  { path: "/", label: "Dashboard", icon: <FaHome /> },
  { path: "/table", label: "Table", icon: <FaTable /> },
  { path: "/billing", label: "Billing", icon: <FaFileInvoiceDollar /> },
  { path: "/rtl", label: "RTL", icon: <MdTranslate /> },
  { path: "/profile", label: "Profile", icon: <FaUser /> },
  { path: "/signup", label: "Sign Up", icon: <FaUserPlus /> },
  { path: "/login", label: "Sign In", icon: <FaSignInAlt /> },
];

interface SidebarProps {
  closeSidebar?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ closeSidebar }) => {
  const location = useLocation();
  const [, setActivePath] = useState(location.pathname);

  return (
    <nav className="flex flex-col h-full text-white ml-0 bg-[#dde2eb]">
      {/* Logo Section */}
      <div className="py-[3vh] flex items-center justify-center gap-[1vw]">
        <a href="/">
          <PurityLogo className="w-[2vw] h-[2vw]" />
        </a>
        <h2 className="text-base sm:text-lg md:text-xl lg:text-[1.2vw] font-bold text-black">
          <a href="/">Purity UI</a>
        </h2>
      </div>

      {/* Divider */}
      <div className="h-[0.2vh] w-full bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-[1vh]" />

      {/* Menu Items */}
      <ul className="flex flex-col gap-[0.8vh] flex-1 mt-[1vh] px-[1vw]">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => {
                  setActivePath(item.path);
                  if (closeSidebar) closeSidebar();
                }}
                className={`flex items-center gap-[1vw] px-[1.5vw] py-[0.5vh] rounded-[1vw] 
                  text-sm sm:text-base md:text-lg lg:text-[0.9vw] font-medium transition-colors ${
                  isActive
                    ? "bg-white text-black shadow-md"
                    : "hover:bg-white text-gray-700 hover:text-black"
                }`}
              >
                <div
                  className={`p-[0.8vw] rounded-[1vw] text-white ${
                    isActive ? "bg-[#4FD1C5]" : "bg-[#4FD1C5]"
                  }`}
                >
                  {item.icon}
                </div>
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="bg-[#92a0b9] bg-opacity-40 w-[14vw] rounded-[1vw] p-[2vw] m-1 bg-[url('/BgImage12.png')] bg-cover">
        <div className="flex items-center mb-[0.5vw]">
          <div className="rounded-full bg-white text-blue-700 p-[0.5vw] mr-[1vw] flex items-center justify-center flex-shrink-0">
            {/* <QuestionMarkIcon /> */}
            <FaCircleQuestion />
          </div>
          <div className="font-semibold text-[1vw]">Need help?</div>
        </div>
        <p className="text-gray-400 mb-[1vw] text-[0.8vw]">
          Please check our docs
        </p>
        <button className="bg-blue-700 hover:bg-blue-600 rounded-[0.5vw] py-[1vw] px-[2vw] text-center  w-full text-[0.7vw] ">
          DOCUMENTATION
        </button>
      </div>
    </nav>
  );
};

export default Sidebar;
