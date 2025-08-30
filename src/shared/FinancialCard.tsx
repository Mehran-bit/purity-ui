import type React from "react";
import { FaFileAlt, FaGlobe } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoWallet } from "react-icons/io5";

type ActivityItem = {
  title: string;
  rating: string;
  performance: string;
  icon: "wallet" | "globe" | "file" | "cart";
};

const activityData: ActivityItem[] = [
  {
    title: "Today’s Money",
    rating: "$53,000",
    performance: "+55%",
    icon: "wallet",
  },
  {
    title: "Today’s Users",
    rating: "2,300",
    performance: "+5%",
    icon: "globe",
  },
  {
    title: "New Clients",
    rating: "+3,052",
    performance: "-14%",
    icon: "file",
  },
  {
    title: "Total Sales",
    rating: "$173,000",
    performance: "+8%",
    icon: "cart",
  },
];

const iconMap: Record<ActivityItem["icon"], React.ReactNode> = {
  wallet: <IoWallet />,
  globe: <FaGlobe />,
  file: <FaFileAlt />,
  cart: <FaCartShopping />,
};

const FinancialCard: React.FC = () => {
  return (
    <section>
      <div className="mb-[2vh] w-full grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 lg:gap-[1vw] sm:gap-[2vw] gap-[3vw]">
        {activityData.map((item) => (
          <div
            key={item.title}
            className="rounded-[2vw] flex items-center justify-between p-[2vw] sm:p-[1.5vw] lg:p-[1vw] bg-white shadow-md"
          >
            <div>
              <h3 className="font-medium text-[3.5vw] sm:text-[2vw] lg:text-[0.9vw] text-gray-600">
                {item.title}
              </h3>
              <h2 className="font-bold text-[5vw] sm:text-[2.5vw] lg:text-[1.2vw] text-black">
                {item.rating}
                <span
                  className={`ml-[1vw] sm:ml-[0.8vw] lg:ml-[0.5vw] text-[3.5vw] sm:text-[2vw] lg:text-[0.9vw] ${
                    item.performance.startsWith("-")
                      ? "text-red-600"
                      : "text-green-600"
                  }`}
                >
                  {item.performance}
                </span>
              </h2>
            </div>
            <div
              className="w-[10vw] h-[10vw] sm:w-[6vw] sm:h-[6vw] lg:w-[3vw] lg:h-[3vw] flex items-center justify-center rounded-[50%] bg-gray-300 text-black text-[5vw] sm:text-[2.5vw] lg:text-[1vw]"
              aria-label={item.title}
            >
              {iconMap[item.icon]}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FinancialCard;
