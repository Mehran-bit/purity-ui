"use client";
import { IoCard, IoLogoCss3 } from "react-icons/io5";
import {
  FaBell,
  FaBuysellads,
  FaLinkedin,
  FaSpotify,
  FaWolfPackBattalion,
} from "react-icons/fa";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { BsThreeDotsVertical } from "react-icons/bs";
import { SiAdobexd } from "react-icons/si";
import { GiFlowerTwirl } from "react-icons/gi";
import { BiSolidHeartSquare } from "react-icons/bi";
import ProgressBar from "./ProgressBar";

const projects = [
  {
    icon: <SiAdobexd className="text-[#FF61F6] text-xl md:text-[1.4vw]" />,
    title: "Chakra Soft UI Version",
    members: ["/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg"],
    budget: "$14,000",
    completion: 60,
  },
  {
    icon: <FaBuysellads className="text-[#2684FF] text-xl md:text-[1.4vw]" />,
    title: "Add Progress Track",
    members: ["/profileLogo.jpg", "/profileLogo.jpg"],
    budget: "$3,000",
    completion: 10,
  },
  {
    icon: <GiFlowerTwirl className="text-[#ECB22E] text-xl md:text-[1.4vw]" />,
    title: "Fix Platform Errors",
    members: ["/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg"],
    budget: "Not set",
    completion: 100,
  },
  {
    icon: <FaSpotify className="text-[#2EBD59] text-xl md:text-[1.4vw]" />,
    title: "Launch our Mobile App",
    members: ["/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg"],
    budget: "$32,000",
    completion: 100,
  },
  {
    icon: <BiSolidHeartSquare className="text-[#0052cc] text-xl md:text-[1.4vw]" />,
    title: "Add the New Pricing Page",
    members: ["/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg"],
    budget: "$400",
    completion: 25,
  },
  {
    icon: <FaLinkedin className="text-[#DC395F] text-xl md:text-[1.4vw]" />,
    title: "Redesign New Online Shop",
    members: ["/profileLogo.jpg", "/profileLogo.jpg", "/profileLogo.jpg"],
    budget: "$7,600",
    completion: 40,
  },
];

const orders = [
  { title: "$2400, Design Changes", desc: "22 DEC 7:20 PM", icon: <FaBell className="text-[#0075FF]" /> },
  { title: "New order #4219423", desc: "21 DEC 11:21 PM", icon: <IoLogoCss3 className="text-[#E31A1A]" /> },
  { title: "Server Payments for April", desc: "21 DEC 9:28 PM", icon: <FaWolfPackBattalion className="text-[#4f924f]" /> },
  { title: "New card added for order #3210145", desc: "20 DEC 3:53 PM", icon: <IoCard className="text-[#F6AD55]" /> },
  { title: "Unlock Packages for Development", desc: "19 DEC 11:35 PM", icon: <FaBuysellads className="text-[#4f924f]" /> },
  { title: "New order #9861258", desc: "18 DEC 6:41 PM", icon: <FaLinkedin className="text-[#DC395F]" /> },
];

const OrderOverview = (): React.ReactElement => {
  return (
    <main className="flex flex-col md:flex-row gap-4 md:gap-[0.75vw] mb-6 w-full mt-[5vh] md:mt-[8vh]">
      {/* Left Table Section */}
      <section className="flex-1 w-full bg-white rounded-lg p-4 md:p-[1.5vw]">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-4 md:mb-[1vw]">
          <div>
            <h2 className="text-base md:text-[1vw] font-semibold">Projects</h2>
            <p className="flex items-center gap-2 md:gap-[.75vw] text-sm md:text-[1vw] font-medium tex-">
              <RiVerifiedBadgeFill className="text-green-600 text-[1rem] md:text-[1.25vw]" />
              30 done this month
            </p>
          </div>
          <button
            type="button"
            aria-label="More options"
            className="mt-2 md:mt-0 p-2 md:p-[.75vw] text-[1rem] md:text-[1.25vw] rounded-md bg-hover"
          >
            <BsThreeDotsVertical />
          </button>
        </header>

        <div className="overflow-x-auto w-full">
          <table className="w-full table-auto border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="px-2 md:px-[1vw] py-2 md:py-[1vw] text-left text-xs md:text-[.7vw] font-medium text-gray-500 uppercase tracking-wider">
                  COMPANIES
                </th>
                <th className="px-2 md:px-[1vw] py-2 md:py-[.6vw] text-left text-xs md:text-[.7vw] font-medium text-gray-500 uppercase tracking-wider">
                  MEMBERS
                </th>
                <th className="px-2 md:px-[1vw] py-2 md:py-[.6vw] text-left text-xs md:text-[.7vw] font-medium text-gray-500 uppercase tracking-wider">
                  BUDGET
                </th>
                <th className="px-2 md:px-[1vw] py-2 md:py-[.6vw] text-left text-xs md:text-[.7vw] font-medium text-gray-500 uppercase tracking-wider">
                  COMPLETION
                </th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => (
                <tr key={index}>
                  <td className="px-2 md:px-[1vw] py-2 md:py-[1.4vw] whitespace-normal">
                    <div className="flex items-center gap-2 md:gap-[1vw] flex-wrap">
                      {project.icon}
                      <span className="text-sm md:text-[.9vw] font-medium text-gray-900">{project.title}</span>
                    </div>
                  </td>
                  <td className="px-2 md:px-[1vw] py-2 md:py-[.6vw] whitespace-normal">
                    <div className="flex flex-wrap -space-x-2 md:-space-x-[.5vw]">
                      {project.members.map((member, i) => (
                        <img
                          key={i}
                          className="h-6 w-6 md:h-[1.5vw] md:w-[1.5vw] rounded-full ring-1 md:ring-[.2vw] ring-white mb-1"
                          src={member}
                          alt="Member"
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-2 md:px-[1vw] py-2 md:py-[.6vw] text-sm md:text-[.9vw] text-gray-500">{project.budget}</td>
                  <td className="px-2 md:px-[1vw] py-2 md:py-[.6vw] text-sm md:text-[.9vw] text-gray-500">
                    <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-[.5vw]">
                      <span>{project.completion}%</span>
                      <ProgressBar width={project.completion} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Right Orders List Section */}
      <aside className="flex-1 w-full bg-white rounded-lg p-4 md:p-[1.5vw] mt-4 md:mt-0">
        <header className="mb-2 md:mb-[.4vw]">
          <h2 className="text-base md:text-[1vw] font-semibold">Orders overview</h2>
          <p className="flex items-center gap-2 md:gap-[.75vw] text-sm md:text-[1vw] font-medium text-secondary">
            <RiVerifiedBadgeFill className="text-green-600 text-[1rem] md:text-[1.25vw]" />
            +30% this month
          </p>
        </header>

        <ul className="grid grid-cols-1 gap-2 md:gap-[.75vw]">
          {orders.map((item, index) => (
            <li
              key={index}
              className="flex items-center gap-2 md:gap-[1.25vw] p-2 md:p-[.4vw] rounded-md hover:bg-hover flex-wrap"
            >
              <span className="p-2 md:p-[.4vw] text-xl md:text-[1.5vw] rounded-md bg-hover">{item.icon}</span>
              <div>
                <h3 className="text-sm md:text-[1vw] font-thin">{item.title}</h3>
                <time className="text-sm md:text-[1vw] text-secondary">{item.desc}</time>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
};

export default OrderOverview;
