import { useState } from "react";
import { useLocation, Link, Outlet } from "react-router-dom";
import { IoSearchOutline, IoSettingsSharp } from "react-icons/io5";
import { FaUser } from "react-icons/fa";
import { BiSolidBell } from "react-icons/bi";
import { MdMenu } from "react-icons/md";
import Sidebar from "./Sidebar";

const routes = [
  { path: "/", title: "Dashboard" },
  { path: "/table", title: "Table" },
  { path: "/billing", title: "Billing" },
  { path: "/rtl", title: "RTL" },
  { path: "/profile", title: "Profile" },
  { path: "/signup", title: "Sign Up" },
  { path: "/login", title: "Login" },
];

const Layout = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const currentRoute = routes.find((r) => r.path === location.pathname);
  const currentTitle = currentRoute?.title || "Unknown";

  return (
    <main className="w-screen h-screen relative">
      <section className="h-full w-full mx-auto  md:flex">
        <aside
          className={`fixed md:static top-0 right-0 
             md:w-[15vw] w-[70vw] h-full 
            bg-custom-gradient md:px-[] z-20 transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "translate-x-full"} md:translate-x-0`}
        >
          <Sidebar closeSidebar={() => setSidebarOpen(false)} />
        </aside>

        {sidebarOpen && (
          <div
            className="fixed top-0 left-0 w-full h-full bg-black/50 z-10"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <main className="md:w-[85vw] w-full max-h-screen overflow-y-scroll [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <header className="sticky top-0 z-10  md:px-[1.25vw] px-4 md:h-[5vw] h-[10vh] flex items-center justify-between bg-[#E2E8F0]">
            <div className="md:hidden block">
              <h2 className=" py-2 text-2xl text-center">PURITY UI</h2>
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white to-transparent" />
            </div>

            <MdMenu
              className="md:hidden block text-3xl cursor-pointer"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            />

            <div className="md:flex hidden flex-col font-semibold ">
              <h3 className="md:text-[1.1vw] text-sm font-semibold">
                <span className="font-medium text-secondary">Pages </span>/ {currentTitle}
              </h3>
              <h3 className="md:text-[1.25vw] text-base">{currentTitle}</h3>
            </div>

            <div className="md:flex hidden items-center md:gap-[1.25vw] gap-4 ">
              <div className="flex items-center w-[20vw] md:gap-[.75vw] gap-2 rounded-xl border border-gray-700 bg-gray-800 md:px-[1.25vw] px-4 md:text-[1.1vw] text-sm text-gray-300">
                <IoSearchOutline className=" md:text-[1.5vw] text-xl" />
                <input
                  type="text"
                  placeholder="Type here to search..."
                  className="md:h-[2.5vw] h-8 md:w-[15vw] w-48 focus:outline-none bg-transparent"
                  aria-label="Search"
                />
              </div>

              <Link
                to="/login"
                className="flex items-center md:gap-[.4vw] gap-1 "
              >
                <FaUser className="md:text-[1.4vw] text-lg" />
                <span className="md:text-[1.1vw] text-sm hidden md:block">Sign in</span>
              </Link>

              <Link to="/profile">
                <IoSettingsSharp className="md:text-[1.4vw] text-lg " />
              </Link>

              <Link to="/table">
                <BiSolidBell className="md:text-[1.4vw] text-lg " />
              </Link>
            </div>
          </header>

          <div className="md:px-[1.5vw] px-4 md:pt-[1.5vw] pt-4">
            <Outlet />
          </div>
        </main>
      </section>
    </main>
  );
};

export default Layout;
