"use client";
import { BsThreeDotsVertical } from "react-icons/bs";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { SiAdobexd } from "react-icons/si";
import { FaBuysellads, FaSpotify } from "react-icons/fa";
import { GiFlowerTwirl } from "react-icons/gi";
import { BiSolidHeartSquare } from "react-icons/bi";
import ProgressBar from "./ProgressBar";

const StatusButton = ({ status }: { status: "Online" | "Offline" }) => (
  <button
    className={`${
      status === "Online"
        ? "bg-green-400 hover:bg-green-700"
        : "bg-[#CBD5E0] hover:bg-[#5c91ca]"
    } md:px-[0.75vw] px-[0.5vw] md:py-[0.4vw] py-[0.25vw] rounded-md 
      text-xs sm:text-sm md:text-[0.8vw]`}
  >
    {status}
  </button>
);

type Employee = {
  name: string;
  email: string;
  role: string;
  department: string;
  avatar: string;
  status: "Online" | "Offline";
  date: string;
};

const employeeTitles = ["AUTHOR", "FUNCTION", "STATUS", "EMPLOYED", "UPDATE"];

const employees: Employee[] = [
  {
    name: "Esthera Jackson",
    email: "esthera@simmmple.com",
    role: "Project Manager",
    department: "Operations",
    avatar: "/ProfileLogo2.png",
    status: "Online",
    date: "03/01/25",
  },
  {
    name: "Alexa Liras",
    email: "alexa@simmmple.com",
    role: "Software Engineer",
    department: "Backend Development",
    avatar: "/ProfileLogo2.png",
    status: "Offline",
    date: "12/02/25",
  },
  {
    name: "Laurent Michael",
    email: "laurent@simmmple.com",
    role: "Product Owner",
    department: "Project Management",
    avatar: "/ProfileLogo2.png",
    status: "Online",
    date: "28/03/25",
  },
  {
    name: "Freduardo Hill",
    email: "freduardo@simmmple.com",
    role: "Team Lead",
    department: "Engineering",
    avatar: "/ProfileLogo2.png",
    status: "Offline",
    date: "10/04/25",
  },
  {
    name: "Daniel Thomas",
    email: "daniel@simmmple.com",
    role: "Frontend Developer",
    department: "Web Development",
    avatar: "/ProfileLogo2.png",
    status: "Online",
    date: "19/05/25",
  },
  {
    name: "Mark Wilson",
    email: "mark@simmmple.com",
    role: "UI/UX Designer",
    department: "Design Department",
    avatar: "/ProfileLogo2.png",
    status: "Offline",
    date: "07/06/25",
  },
];

const projectTitles = ["COMPANIES", "BUDGET", "STATUS", "COMPLETION"];

const projects = [
  {
    icon: <SiAdobexd className="text-[#FF61F6] md:text-[1.4vw] text-[1rem]" />,
    title: "Chakra Soft UI Version",
    status: "Working",
    budget: "$14,000",
    completion: 60,
  },
  {
    icon: <FaBuysellads className="text-[#2684FF] md:text-[1.4vw] text-[1rem]" />,
    title: "Add Progress Track",
    status: "Completed",
    budget: "$3,000",
    completion: 20,
  },
  {
    icon: <GiFlowerTwirl className="text-[#ECB22E] md:text-[1.4vw] text-[1rem]" />,
    title: "Fix Platform Errors",
    status: "In Review",
    budget: "Not set",
    completion: 80,
  },
  {
    icon: <FaSpotify className="text-[#2EBD59] md:text-[1.4vw] text-[1rem]" />,
    title: "Launch our Mobile App",
    status: "Ongoing",
    budget: "$32,000",
    completion: 100,
  },
  {
    icon: (
      <BiSolidHeartSquare className="text-[#0052cc] md:text-[1.4vw] text-[1rem]" />
    ),
    title: "Add the New Pricing Page",
    status: "Pending",
    budget: "$400",
    completion: 40,
  },
];

const Table1 = () => {
  return (
    <section>
      {/* Employees Table */}
      <div className="h-full w-full bg-cover rounded-xl shadow-lg bg-brand md:p-[1.5vw] p-[1vw] md:mb-[1.5vw] mb-[1vw]">
        <header className="text-sm sm:text-base md:text-[1vw] font-semibold">
          Orders Overview
        </header>
        <div className="overflow-x-auto md:mt-[0.75vw] mt-[0.5vw]">
          <table className="min-w-full text-left">
            <thead>
              <tr>
                {employeeTitles.map((title) => (
                  <th
                    key={title}
                    className="px-[1vw] py-[0.5vw] text-xs sm:text-sm md:text-[0.7vw] font-medium text-secondary uppercase"
                  >
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map(
                ({ name, email, avatar, role, department, status, date }) => (
                  <tr key={name}>
                    <td className="px-[1vw] py-[0.5vw] flex items-center gap-[0.5vw]">
                      <img
                        src={avatar}
                        alt={name}
                        className="w-8 h-8 md:w-[2.5vw] md:h-[2.5vw] rounded-full object-cover"
                      />
                      <div>
                        <h2 className="text-sm sm:text-base md:text-[1vw] font-medium">
                          {name}
                        </h2>
                        <h3 className="hidden md:block text-xs sm:text-sm md:text-[0.8vw] text-secondary">
                          {email}
                        </h3>
                      </div>
                    </td>
                    <td className="px-[1vw] py-[0.5vw]">
                      <h2 className="text-sm sm:text-base md:text-[1vw] font-medium">
                        {role}
                      </h2>
                      <h3 className="hidden md:block text-xs sm:text-sm md:text-[0.8vw] text-secondary">
                        {department}
                      </h3>
                    </td>
                    <td className="px-[1vw] py-[0.5vw]">
                      <StatusButton status={status} />
                    </td>
                    <td className="px-[1vw] py-[0.5vw] text-xs sm:text-sm md:text-[0.8vw]">
                      {date}
                    </td>
                    <td className="px-[1vw] py-[0.5vw]">
                      <button className="text-blue-500 hover:underline text-xs sm:text-sm md:text-[0.8vw]">
                        Edit
                      </button>
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Projects Table */}
      <div className="h-full w-full bg-cover rounded-xl shadow-lg bg-brand md:p-[1.5vw] p-[1vw]">
        <header className="flex items-center justify-between">
          <aside>
            <h2 className="text-sm sm:text-base md:text-[1vw] font-semibold">
              Project
            </h2>
            <div className="flex items-center md:gap-[0.75vw] gap-[0.5vw]">
              <RiVerifiedBadgeFill className="text-green-600 md:text-[1.25vw] text-base" />
              <h3 className="font-medium text-xs sm:text-sm md:text-[0.8vw] text-secondary">
                30 done this month
              </h3>
            </div>
          </aside>
          <BsThreeDotsVertical className="md:p-[0.75vw] p-[0.5vw] md:text-[2.5vw] text-xl rounded-lg bg-hover" />
        </header>
        <div className="overflow-x-auto md:mt-[0.75vw] mt-[0.5vw]">
          <table className="min-w-full text-left">
            <thead>
              <tr>
                {projectTitles.map((title) => (
                  <th
                    key={title}
                    className="px-[1vw] py-[0.5vw] text-xs sm:text-sm md:text-[0.7vw] font-medium text-secondary uppercase"
                  >
                    {title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map(({ icon, title, status, budget, completion }) => (
                <tr key={title}>
                  <td className="px-[1vw] py-[0.5vw] flex items-center gap-[0.5vw] text-xs sm:text-sm md:text-[0.8vw]">
                    {icon} {title}
                  </td>
                  <td className="px-[1vw] py-[0.5vw] text-xs sm:text-sm md:text-[0.8vw]">
                    {budget}
                  </td>
                  <td className="px-[1vw] py-[0.5vw] text-xs sm:text-sm md:text-[0.8vw]">
                    {status}
                  </td>
                  <td className="px-[1vw] py-[0.5vw] flex items-center gap-[0.5vw] text-xs sm:text-sm md:text-[0.8vw]">
                    {completion}% <ProgressBar width={completion} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Table1;
