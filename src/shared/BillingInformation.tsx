import { RiDeleteBinFill } from "react-icons/ri";
import { BsCalendar2CheckFill, BsExclamationCircle } from "react-icons/bs";
import { BiDownArrowCircle, BiSolidPencil, BiUpArrowCircle } from "react-icons/bi";

interface Billing {
  name: string;
  company: string;
  mail: string;
  VAT: string;
}

interface Transaction {
  company: string;
  date: string;
  amount: string;
  trend: "true" | "false" | "pending";
  day: boolean;
}

const billing: Billing[] = [
  { name: "Oliver Liam", company: "Viking Burrito", mail: "oliver@burrito.com", VAT: "FRB1235476" },
  { name: "Oliver Liam", company: "Viking Burrito", mail: "oliver@burrito.com", VAT: "FRB1235476" },
  { name: "Oliver Liam", company: "Viking Burrito", mail: "oliver@burrito.com", VAT: "FRB1235476" },
];

const transactions: Transaction[] = [
  { company: "Netflix", date: "25 August 2025 at 12:45 PM", amount: "-$2500", trend: "false", day: true },
  { company: "Apple", date: "25 August 2025 at 6:14 AM", amount: "+$2500", trend: "true", day: true },
  { company: "Stripe", date: "24 August 2025 at 9:54 AM", amount: "+$800", trend: "true", day: false },
  { company: "HubSpot", date: "24 August 2025 at 9:54 AM", amount: "+$1700", trend: "true", day: false },
  { company: "WebFow", date: "24 August 2025 at 9:54 AM", amount: "Pending", trend: "pending", day: false },
  { company: "Microsoft", date: "24 August 2025 at 9:54 AM", amount: "+$800", trend: "false", day: false },
];

function BillingInformation() {
  return (
    <div className="grid grid-cols-1  md:grid-cols-7 gap-4 ">
      {/* BILLING INFORMATION (LEFT) */}
      <section className="md:col-span-4 col-span-7 rounded-2xl md:p-[1.5vw] p-4">
        <h2 className="md:text-[1.25vw] text-sm md:pb-[.75vw] pb-2">Billing Information</h2>
        <ul>
          {billing.map((bill, idx) => (
            <li
              key={idx}
              className="flex items-start md:mt-[.75vw] mt-2 justify-between hover:bg-hover 
              bg-gradient-to-br from-[rgba(34,36,56,0.3)] via-transparent to-[rgba(8,12,32,0.24)] 
              rounded-md md:p-[.75vw] p-2"
            >
              <div>
                <h3 className="md:text-base md:text-[1vw] text-xs md:mb-[.4vw] mb-1 font-bold">{bill.name}</h3>
                <p className="md:text-[1vw] text-xs text-secondary">
                  Company Name: {bill.company}
                  <br />
                  Email Address: {bill.mail}
                  <br />
                  VAT Number: {bill.VAT}
                </p>
              </div>
              <div className="flex items-center md:text-[.75vw] text-xs text-secondary">
                <RiDeleteBinFill className="md:mt-[.1vw] mt-[3px] md:mx-[.4vw] mx-1 text-red-600" />
                <span className="md:mr-[.4vw] mr-1 text-red-600">DELETE</span>
                <BiSolidPencil className="md:mt-[.1vw] mt-[3px] md:mx-[.4vw] mx-1" />
                <span>EDIT</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* TRANSACTIONS (RIGHT) */}
      <section className="md:col-span-3 col-span-7 rounded-2xl md:p-[1.5vw] p-4 bg-brand">
        <header className="flex items-center justify-between md:pb-[.75vw] pb-2">
          <h2 className="md:text-[1.25vw] text-sm">Your Transactions</h2>
          <div className="flex items-center md:text-[.75vw] text-xs text-secondary">
            <BsCalendar2CheckFill className="md:mt-[.1vw] mt-[3px] md:mx-[.4vw] mx-1" />
            <span>23 - 30 March 2020</span>
          </div>
        </header>

        {/* NEWEST */}
        <h3 className="md:text-[.75vw] text-xs text-secondary">NEWEST</h3>
        <ul>
          {transactions.filter((t) => t.day).map((item, idx) => (
            <li key={idx} className="flex items-center md:p-[.4vw] hover:bg-hover rounded-md p-1 justify-between">
              <aside className="flex items-center md:gap-[.75vw] gap-2">
                {item.trend === "true" && <BiUpArrowCircle className="md:text-[2.5vw] text-3xl text-green-600 font-thin" />}
                {item.trend === "false" && <BiDownArrowCircle className="md:text-[2.5vw] text-3xl text-red-600 font-thin" />}
                {item.trend === "pending" && <BsExclamationCircle className="md:text-[2.5vw] text-3xl text-secondary font-thin" />}
                <div>
                  <h3 className="md:text-base md:text-[1vw] text-xs font-semibold">{item.company}</h3>
                  <p className="md:text-[1vw] text-xs text-secondary">{item.date}</p>
                </div>
              </aside>
              <p
                className={`md:text-[.75vw] text-xs ${
                  item.trend === "true"
                    ? "text-green-600"
                    : item.trend === "false"
                    ? "text-red-600"
                    : "text-secondary"
                }`}
              >
                {item.amount}
              </p>
            </li>
          ))}
        </ul>

        {/* PREVIOUS */}
        <h3 className="md:text-[.75vw] text-xs text-secondary md:mt-[.75vw] mt-2">PREVIOUS</h3>
        <ul>
          {transactions.filter((t) => !t.day).map((item, idx) => (
            <li key={idx} className="flex items-center md:p-[.4vw] hover:bg-hover rounded-md p-1 justify-between">
              <aside className="flex items-center md:gap-[.75vw] gap-2">
                {item.trend === "true" && <BiUpArrowCircle className="md:text-[2.5vw] text-3xl text-green-600 font-thin" />}
                {item.trend === "false" && <BiDownArrowCircle className="md:text-[2.5vw] text-3xl text-red-600 font-thin" />}
                {item.trend === "pending" && <BsExclamationCircle className="md:text-[2.5vw] text-3xl text-secondary font-thin" />}
                <div>
                  <h3 className="md:text-base md:text-[1vw] text-xs font-semibold">{item.company}</h3>
                  <p className="md:text-[1vw] text-xs text-secondary">{item.date}</p>
                </div>
              </aside>
              <p
                className={`md:text-[.75vw] text-xs ${
                  item.trend === "true"
                    ? "text-green-600"
                    : item.trend === "false"
                    ? "text-red-600"
                    : "text-secondary"
                }`}
              >
                {item.amount}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default BillingInformation;
