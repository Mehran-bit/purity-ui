import { useState } from "react";
import { FaFacebook, FaInstagramSquare } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

const ProfileCards = () => {
  const [followsMe, setFollowsMe] = useState(true);
  const [answersOnPost, setAnswersOnPost] = useState(false);
  const [mentionsMe, setMentionsMe] = useState(true);
  const [newLaunches, setNewLaunches] = useState(false);
  const [monthlyUpdates, setMonthlyUpdates] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(true);

  const conversations = [
    { id: 1, name: "Esthera Jackson", message: "Hi! I need more informations...", avatar: "/public/Image (1).png" },
    { id: 2, name: "Esthera Jackson", message: "Awesome work, can you change...", avatar: "/public/image1 (2).png" },
    { id: 3, name: "Esthera Jackson", message: "Have a great afternoon...", avatar: "/public/Image (1).png" },
    { id: 4, name: "Esthera Jackson", message: "About files I can...", avatar: "/public/image3 (2).png" },
  ];

  const Toggle = ({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) => (
    <div
      className={`relative w-12 h-6 cursor-pointer rounded-full ${enabled ? "bg-blue-600" : "bg-gray-200"}`}
      onClick={onToggle}
    >
      <div
        className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white border border-gray-300 transition-transform ${
          enabled ? "translate-x-6" : ""
        }`}
      ></div>
    </div>
  );

  return (
    <div
      className="p-4 md:p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans mt-8 md:mt-12"
      style={{ minHeight: "100vh", padding: "4vw" }}
    >
      {/* Platform Settings Card */}
      <div className="bg-white rounded-xl shadow p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-semibold mb-4">
          Platform Settings
        </h2>
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase text-gray-500 mb-3">
            Account
          </h3>
          <div className="flex items-center justify-between mb-3">
            <Toggle enabled={followsMe} onToggle={() => setFollowsMe(!followsMe)} />
            <label className="text-gray-800 text-sm md:text-base ml-3">
              Email me when someone follows me
            </label>
          </div>
          <div className="flex items-center justify-between mb-3">
            <Toggle enabled={answersOnPost} onToggle={() => setAnswersOnPost(!answersOnPost)} />
            <label className="text-gray-800 text-sm md:text-base ml-3">
              Email me when someone answers on my post
            </label>
          </div>
          <div className="flex items-center justify-between mb-3">
            <Toggle enabled={mentionsMe} onToggle={() => setMentionsMe(!mentionsMe)} />
            <label className="text-gray-800 text-sm md:text-base ml-3">
              Email me when someone mentions me
            </label>
          </div>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase text-gray-500 mb-3">
            Application
          </h3>
          <div className="flex items-center mb-3">
            <Toggle enabled={newLaunches} onToggle={() => setNewLaunches(!newLaunches)} />
            <label className="ml-3 text-gray-800 text-sm md:text-base">
              New launches and projects
            </label>
          </div>
          <div className="flex items-center mb-3">
            <Toggle enabled={monthlyUpdates} onToggle={() => setMonthlyUpdates(!monthlyUpdates)} />
            <label className="ml-3 text-gray-800 text-sm md:text-base">
              Monthly product updates
            </label>
          </div>
          <div className="flex items-center mb-3">
            <Toggle enabled={subscribeNewsletter} onToggle={() => setSubscribeNewsletter(!subscribeNewsletter)} />
            <label className="ml-3 text-gray-800 text-sm md:text-base">
              Subscribe to newsletter
            </label>
          </div>
        </div>
      </div>
      {/* Profile Information Card */}
      <div className="bg-white rounded-xl shadow p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-semibold mb-4">
          Profile Information
        </h2>
        <p className="text-sm md:text-base text-gray-600 mb-4 leading-relaxed">
          Hi, I'm Alec Thompson. Decisions: If you can't decide, the answer is no...
        </p>
        <p className="text-sm md:text-base text-gray-800 mb-2">
          <span className="font-semibold">Full Name: </span>Alec M. Thompson
        </p>
        <p className="text-sm md:text-base text-gray-800 mb-2">
          <span className="font-semibold">Mobile: </span>(44) 123 123 123
        </p>
        <p className="text-sm md:text-base text-gray-800 mb-2">
          <span className="font-semibold">Email: </span>alecthompson@mail.com
        </p>
        <p className="text-sm md:text-base text-gray-800 mb-4">
          <span className="font-semibold">Location: </span>United States
        </p>
        <div className="flex items-center">
          <p className="text-sm md:text-base font-semibold text-gray-900 mr-3">
            Social Media:
          </p>
          <div className="flex space-x-3 text-blue-600 text-xl">
            <FaFacebook />
            <FaSquareXTwitter />
            <FaInstagramSquare />
          </div>
        </div>
      </div>
      {/* Conversations Card */}
      <div className="bg-white rounded-xl shadow p-4 md:p-6">
        <h2 className="text-lg md:text-xl font-semibold mb-4">Conversations</h2>
        <div>
          {conversations.map((conversation) => (
            <div key={conversation.id} className="flex items-center mb-4 last:mb-0">
              <img
                src={conversation.avatar}
                alt={conversation.name}
                className="w-12 h-12 rounded-full mr-3 object-cover"
              />
              <div className="flex-grow">
                <p className="text-sm md:text-base font-semibold text-gray-900">
                  {conversation.name}
                </p>
                <p className="text-xs md:text-sm text-gray-600">
                  {conversation.message}
                </p>
              </div>
              <button
                className="text-blue-600 text-xs md:text-sm font-semibold px-3 py-1 rounded-full border border-blue-600 hover:bg-blue-50 transition"
              >
                REPLY
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileCards;