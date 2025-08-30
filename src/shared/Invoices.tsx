import React from "react";
import { PiBuildingsFill } from "react-icons/pi";
import { SiMastercard, SiVisa } from "react-icons/si";
import { BiSolidPencil } from "react-icons/bi";
import { IoDocumentText } from "react-icons/io5";
import BillingInformation from "./BillingInformation";

const Invoices: React.FC = () => {
  const invoices = [
    { date: "March 01, 2025", order: "#MS-415646", price: "$180" },
    { date: "February 10, 2025", order: "#RV-126749", price: "$250" },
    { date: "January 25, 2025", order: "#QW-102345", price: "$300" },
    { date: "December 05, 2024", order: "#XS-984561", price: "$120" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-[1vw]">
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 md:gap-[2vw]">
        {/* Left Section */}
        <div className="lg:col-span-4 flex flex-col gap-6 md:gap-[2vw]">
          {/* Row with 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-[2vw]">
            {/* Credit Card (bigger than others) */}
            <div className="relative bg-[url('/Background.png')] bg-cover text-white p-6 md:p-[2vw] rounded-2xl flex flex-col justify-between aspect-[4/3] md:aspect-video">
              <div className="flex justify-between items-center mb-4 md:mb-[2vh]">
                <h2 className="text-base md:text-[1vw] font-medium">Purity UI</h2>
                <div className="flex -space-x-1 md:-space-x-[0.5vw]">
                  <span className="h-3 w-3 md:h-[1vw] md:w-[1vw] rounded-full bg-white opacity-25"></span>
                  <span className="h-3 w-3 md:h-[1vw] md:w-[1vw] rounded-full bg-white opacity-25"></span>
                </div>
              </div>
              <div className="text-lg md:text-[1.4vw] font-bold mb-2 md:mb-[1vh]">
                7812 2139 0823 XXXX
              </div>
              <div className="flex space-x-8 md:space-x-[3vw]">
                <div>
                  <div className="text-xs md:text-[0.7vw] text-gray-300">
                    VALID THRU
                  </div>
                  <div className="text-sm md:text-[0.9vw] font-medium">05/24</div>
                </div>
                <div>
                  <div className="text-xs md:text-[0.7vw] text-gray-300">CVV</div>
                  <div className="text-sm md:text-[0.9vw] font-medium">09X</div>
                </div>
              </div>
            </div>

            {/* Salary Card */}
            <div className="bg-white p-4 md:p-[1.5vw] rounded-2xl flex flex-col items-start shadow-md text-gray-800">
              <div className="w-12 h-12 md:w-[3vw] md:h-[3vw] flex items-center justify-center bg-teal-100 rounded-full mb-3 md:mb-[1vw]">
                <div className="w-8 h-8 md:w-[2vw] md:h-[2vw] flex items-center justify-center bg-teal-500 rounded-lg">
                  <PiBuildingsFill className="text-white text-base md:text-[1vw]" />
                </div>
              </div>
              <h3 className="text-sm md:text-[0.9vw] font-medium text-gray-500 mb-1">
                Salary
              </h3>
              <p className="text-xs md:text-[0.7vw] text-gray-400 mb-2 md:mb-[1vw]">
                Belong Interactive
              </p>
              <p className="text-base md:text-[1vw] font-bold text-gray-800">
                +$2000
              </p>
            </div>

            {/* Paypal Card */}
            <div className="bg-white p-4 md:p-[1.5vw] rounded-2xl flex flex-col items-start shadow-md text-gray-800">
              <div className="w-12 h-12 md:w-[3vw] md:h-[3vw] flex items-center justify-center bg-teal-100 rounded-full mb-3 md:mb-[1vw]">
                <div className="w-8 h-8 md:w-[2vw] md:h-[2vw] flex items-center justify-center bg-teal-500 rounded-lg">
                  <span className="font-bold text-white text-base md:text-[1vw]">
                    P
                  </span>
                </div>
              </div>
              <h3 className="text-sm md:text-[0.9vw] font-medium text-gray-500 mb-1">
                Paypal
              </h3>
              <p className="text-xs md:text-[0.7vw] text-gray-400 mb-2 md:mb-[1vw]">
                Freelance Payment
              </p>
              <p className="text-base md:text-[1vw] font-bold text-gray-800">
                $455.00
              </p>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-4 md:p-[2vw] rounded-2xl shadow-md text-gray-800">
            <div className="flex justify-between items-center mb-4 md:mb-[2vh]">
              <h2 className="text-lg md:text-[1.2vw] font-bold text-gray-800">
                Payment Method
              </h2>
              <button
                className="px-4 py-2 md:px-[1.5vw] md:py-[0.7vh] text-sm md:text-[0.8vw] font-semibold text-white rounded-xl border"
                style={{
                  background:
                    "linear-gradient(81.62deg, #313860 2.25%, #151928 79.87%)",
                }}
              >
                ADD A NEW CARD
              </button>
            </div>
            <ul className="grid md:grid-cols-2 gap-3 md:gap-[1vw]">
              <li className="flex items-center justify-between p-3 md:p-[1vw] rounded-full border border-gray-200">
                <div className="flex items-center">
                  <SiMastercard className="text-lg md:text-[1.2vw] text-orange-500 mr-2 md:mr-[0.5vw]" />
                  <span className="text-sm md:text-[0.9vw] text-gray-500">
                    7812 2139 0823 XXXX
                  </span>
                </div>
                <BiSolidPencil className="text-gray-500 text-sm md:text-[1vw]" />
              </li>
              <li className="flex items-center justify-between p-3 md:p-[1vw] rounded-full border border-gray-200">
                <div className="flex items-center">
                  <SiVisa className="text-lg md:text-[1.2vw] text-blue-800 mr-2 md:mr-[0.5vw]" />
                  <span className="text-sm md:text-[0.9vw] text-gray-500">
                    7812 2139 0823 XXXX
                  </span>
                </div>
                <BiSolidPencil className="text-gray-500 text-sm md:text-[1vw]" />
              </li>
            </ul>
          </div>
        </div>

        {/* Right Section: Invoices */}
        <div className="lg:col-span-3 bg-white p-4 md:p-[2vw] rounded-2xl shadow-md text-gray-800">
          <div className="flex justify-between items-center mb-4 md:mb-[2vh]">
            <h2 className="text-lg md:text-[1.2vw] font-bold text-gray-800">
              Invoices
            </h2>
            <button className="px-4 py-2 md:px-[1.5vw] md:py-[0.7vh] text-sm md:text-[0.8vw] font-semibold text-blue-600 rounded-full bg-blue-100">
              VIEW ALL
            </button>
          </div>
          <ul>
            {invoices.map((invoice, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between py-3 md:py-[1vh] border-b last:border-b-0 border-gray-200"
              >
                <div>
                  <h3 className="text-sm md:text-[0.9vw] font-semibold">
                    {invoice.date}
                  </h3>
                  <p className="text-xs md:text-[0.7vw] text-gray-500">
                    {invoice.order}
                  </p>
                </div>
                <div className="flex items-center text-sm md:text-[0.8vw] text-gray-500">
                  <span className="mr-2 md:mr-[0.5vw]">{invoice.price}</span>
                  <IoDocumentText className="mr-2 md:mr-[0.5vw] text-base md:text-[1vw]" />
                  <span>PDF</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <BillingInformation />
    </div>
  );
};

export default Invoices;
