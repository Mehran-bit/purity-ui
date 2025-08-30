import React, { useState } from "react";
import { FaWrench } from "react-icons/fa";
import { BsFileText } from "react-icons/bs";
import { RiDashboardFill } from "react-icons/ri";

const ProfileHeader: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const handleTabClick = (tab: string) => {
    setActiveTab((prev) => (prev === tab ? null : tab));
  };

  return (
    <section className="hidden md:flex flex-col col-span-4 bg-brand rounded-[1.5vw] bg-[url('/BackgroundImage.png')] bg-cover bg-no-repeat aspect-video py-[2vh] md:py-[3vh] h-[40vh] w-full -mt-[8vh]">
      {/* Top Header */}
      <div className="flex items-center justify-between z-10 bg-white mt-[30vh] md:mt-[35vh] rounded-[1.5vw] w-[90vw] md:w-[75vw] mx-auto px-[2vw] py-[1.5vh]">
        {/* Left Section */}
        <div className="flex items-center gap-[1.5vw]">
          <div className="relative">
            <img
              src="profileImage.png"
              alt="Profile"
              className="w-[6vw] h-[6vw] md:w-[4vw] md:h-[4vw] rounded-[1vw] object-cover"
            />
            {/* Pencil icon overlay */}
            <span className="absolute bottom-0 right-0 bg-primary text-white p-[0.5vw] rounded-full text-[1vw] md:text-[0.8vw]">
              ✏️
            </span>
          </div>
          <div>
            <h2 className="font-semibold text-[1.2vw] md:text-[1vw]">
              Esthera Jackson
            </h2>
            <p className="text-secondary text-[1vw] md:text-[0.9vw]">
              esthera@simmmple.com
            </p>
          </div>
        </div>

        {/* Right Section - Navigation */}
        <div className="flex items-center gap-[2vw]">
          <button
            onClick={() => handleTabClick("overview")}
            className={`flex items-center gap-[0.8vw] rounded-[0.8vw] text-[1vw] md:text-[0.9vw] font-medium px-[1.5vw] py-[1vh] transition ${
              activeTab === "overview"
                ? "bg-primary text-white"
                : "hover:bg-gray-100"
            }`}
          >
            <RiDashboardFill className="text-[1vw] md:text-[0.9vw]" />
            OVERVIEW
          </button>
          <button
            onClick={() => handleTabClick("teams")}
            className={`flex items-center gap-[0.8vw] rounded-[0.8vw] text-[1vw] md:text-[0.9vw] font-medium px-[1.5vw] py-[1vh] transition ${
              activeTab === "teams"
                ? "bg-primary text-white"
                : "hover:bg-gray-100"
            }`}
          >
            <BsFileText className="text-[1vw] md:text-[0.9vw]" />
            TEAMS
          </button>
          <button
            onClick={() => handleTabClick("projects")}
            className={`flex items-center gap-[0.8vw] rounded-[0.8vw] text-[1vw] md:text-[0.9vw] font-medium px-[1.5vw] py-[1vh] transition ${
              activeTab === "projects"
                ? "bg-primary text-white"
                : "hover:bg-gray-100"
            }`}
          >
            <FaWrench className="text-[1vw] md:text-[0.9vw]" />
            PROJECTS
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProfileHeader;
