import { IoMdArrowForward } from "react-icons/io";
import { SlEnergy } from "react-icons/sl";

const DashboardCards = () => {
  return (
    <section
      aria-label="Welcome and referral tracking"
      className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 md:gap-[0.8vw] gap-[1vw] md:mb-[1.5vh] mt-[2vh] w-full"
    >
      {/* Welcome Card and Chakra Card */}
      <article
        className="lg:col-span-2 col-span-1 h-full min-h-[55vh] w-full bg-[#f8f9fa] rounded-[1.5vw] md:p-[1.5vw] p-[2vw] flex flex-col justify-between transition-all duration-300 shadow-lg"
        aria-label="Welcome card"
      >
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-[1vw] h-full">
          <div className="flex flex-col justify-between h-full">
            <header>
              <p className="font-medium text-[3.5vw] sm:text-[2vw] lg:text-[0.7vw] text-gray-500">
                Built by developers
              </p>
              <h2 className="font-bold text-[4vw] sm:text-[2.5vw] lg:text-[1.2vw] text-black">
                Purity UI Dashboard
              </h2>
              <p className="font-medium text-[3.2vw] sm:text-[2vw] lg:text-[0.9vw] text-gray-500 mb-[2vh]">
                From colors, cards, typography to complex elements, you will
                find the full documentation.
              </p>
            </header>
            <footer className="mt-auto">
              <a
                href="#"
                className="flex items-center text-[3.2vw] sm:text-[2vw] lg:text-[0.9vw] font-semibold text-black hover:text-[#4FD1C5]"
              >
                Read more <IoMdArrowForward className="ml-[0.5vw]" />
              </a>
            </footer>
          </div>
          <div className="bg-[#4FD1C5] flex items-center justify-center rounded-[1.5vw] text-white text-[5vw] sm:text-[3.5vw] lg:text-[2vw] p-[1vw] h-full">
            <SlEnergy className="text-yellow-400 mr-[0.5vw]" />
            chakra
          </div>
        </div>
      </article>

      {/* Work with the Rockets Card */}
      <article
        className="relative lg:col-span-1 col-span-1 h-full min-h-[55vh] w-full rounded-[1.5vw] overflow-hidden shadow-lg"
        aria-label="Work with the Rockets card"
      >
        <img
          src="/bgcard.png"
          alt="People working in a group"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-opacity-50 flex flex-col justify-end p-[2vw] text-white bg-[url('/Cards.png')] bg-cover">
          <div className="mb-[33vh]">
            <h2 className="text-[4vw] sm:text-[2.5vw] lg:text-[1.5vw] font-bold">
              Work with the Rockets
            </h2>
            <p className="text-[3.2vw] sm:text-[2vw] lg:text-[0.9vw] mb-[4vh]">
              Wealth creation is an evolutionarily recent positive-sum game. It
              is all about who take the opportunity first.
            </p>
          </div>
          <a
            href="#"
            className="flex items-center text-[3.2vw] sm:text-[2vw] lg:text-[0.9vw] font-semibold hover:text-[#4FD1C5]"
          >
            Read more <IoMdArrowForward className="ml-[0.5vw]" />
          </a>
        </div>
      </article>
    </section>
  );
};

export default DashboardCards;
