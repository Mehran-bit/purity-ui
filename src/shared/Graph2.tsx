"use client";
import { FaRocket } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { IoWallet } from "react-icons/io5";
import { TiSpanner } from "react-icons/ti";
import {
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import type { NameType, ValueType } from "recharts/types/component/DefaultTooltipContent";
import ProgressBar from "./ProgressBar";
import Graph1 from "./Graph1";

interface ChartData {
  name: string;
  sales: number;
  profit: number;
  tax: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: ValueType;
    color?: string;
  }>;
  label?: NameType;
}

const data: ChartData[] = [
  { name: "Jan", sales: 400, profit: 200, tax: 250 },
  { name: "Feb", sales: 300, profit: 300, tax: 300 },
  { name: "Mar", sales: 250, profit: 450, tax: 200 },
  { name: "Apr", sales: 450, profit: 250, tax: 350 },
  { name: "May", sales: 350, profit: 350, tax: 350 },
  { name: "Jun", sales: 200, profit: 400, tax: 150 },
  { name: "Jul", sales: 400, profit: 250, tax: 300 },
  { name: "Aug", sales: 300, profit: 300, tax: 300 },
  { name: "Sep", sales: 450, profit: 200, tax: 250 },
  { name: "Oct", sales: 250, profit: 400, tax: 150 },
  { name: "Nov", sales: 400, profit: 300, tax: 350 },
  { name: "Dec", sales: 300, profit: 450, tax: 200 },
];

const stats = [
  { icon: IoWallet, label: "Users", value: "32,984", progress: 80 },
  { icon: FaRocket, label: "Clicks", value: "2,42m", progress: 65 },
  { icon: FaCartShopping, label: "Sales", value: "2,400$", progress: 50 },
  { icon: TiSpanner, label: "Items", value: "320", progress: 90 },
];

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="w-[10vw] h-[8vh] bg-[#4a4f8172] rounded-[0.5vw] flex flex-col justify-center p-[1vw]">
        <div className="text-center font-bold mb-[1vh] text-xs sm:text-sm md:text-[1vw]">{label}</div>
        <div className="text-left text-xs sm:text-sm md:text-[0.9vw]">
          {payload.map((entry, index) => (
            <div key={index} style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const Graph2 = () => {
  return (
    <section className="grid grid-cols-7 w-full gap-[1vw] mb-[2vh]">
      {/* Left Chart Section */}
      <div className="col-span-7 md:col-span-3 bg-brand rounded-[2vw] p-[1.5vw] shadow-xl h-[55vh]">
        <div className="h-[25vh]">
          <Graph1 />
        </div>
        <h2 className="font-semibold text-base sm:text-lg md:text-[1.2vw] mt-[1vh]">
          Active Users
        </h2>
        <p className="text-green-400 text-sm sm:text-base md:text-[1vw] mb-[2vh]">
          (+15%) more in 2025
        </p>

        {/* Horizontal scrollable stats cards */}
        <div className="flex flex-nowrap space-x-2">
          {stats.map(({ icon: Icon, label, value, progress }, index) => (
            <div
              key={index}
              className="bg-hover p-[1vw] rounded-[1vw] transition-all duration-300 hover:shadow-[0_0_1vw_0.2vw_rgba(0,117,255,0.6)] flex-shrink-0"
            >
              <div className="flex items-center ">
                <Icon className="p-[1vw] text-lg sm:text-xl md:text-[2.5vw] rounded-[1vw]" />
                <p className="text-xs sm:text-sm md:text-[1vw] ml-1">{label}</p>
              </div>
              <h2 className="font-semibold text-sm sm:text-base md:text-[1.1vw] mt-[0.5vh]">
                {value}
              </h2>
              <ProgressBar width={progress} />
            </div>
          ))}
        </div>
      </div>

      {/* Right Chart Section */}
      <div className="col-span-7 md:col-span-4 bg-brand rounded-[2vw] p-[1.5vw] shadow-xl h-[55vh]">
        <h2 className="font-semibold text-base sm:text-lg md:text-[1.1vw]">
          Sales overview
        </h2>
        <p className="text-green-400 text-sm sm:text-base md:text-[1vw] mb-[2vh]">
          (+5) more in 2021
        </p>
        <div className="h-[45vh]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8ED1C6" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#8ED1C6" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4FD1C5" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#4FD1C5" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorTax" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A4B3C5" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#A4B3C5" stopOpacity={0.1} />
                </linearGradient>
              </defs>

              <XAxis dataKey="name" stroke="#A4B3C5" fontSize={12} />
              <YAxis stroke="#A4B3C5" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />

              <Area
                type="monotone"
                dataKey="sales"
                stroke="#2C3D55"
                fill="url(#colorTax)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="profit"
                stroke="#4FD1C5"
                fill="url(#colorProfit)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default Graph2;
