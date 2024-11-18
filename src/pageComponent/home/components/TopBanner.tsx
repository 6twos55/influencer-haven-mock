import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BsFillPlusSquareFill, BsPersonVcardFill } from "react-icons/bs";
import { FaSquarePlus } from "react-icons/fa6";

export default function TopBanner() {
  return (
    <section className="w-full h-[73vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] bg-[url('/banner.png')] bg-cover bg-bottom relative pt-36 pb-10 z-10">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-0 dark:bg-opacity-80 h-full"></div>

      {/* Content */}
      <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 lg:gap-32 justify-end h-full">
        {/* Banner's main text */}
        <div className="w-[83%] sm:w-[360px] md:w-[420px] lg:w-[500px] pl-4 lg:pl-8 xl:pl-16">
          <h1 className="text-[#374A68] dark:text-[#E5E5FF] text-[24px] sm:text-[35px] md:text-[40px] lg:text-5xl font-semibold py-2 leading-none">
            Welcome back, <span className="text-primary">Joseph</span>
          </h1>
        </div>

        {/* Banner actions */}
        <div className="flex gap-8 justify-between px-4 lg:px-8 xl:px-16">
          <span className="w-full bg-white dark:bg-[#101010] flex justify-between items-center px-6 py-8 rounded-2xl border border-gray-400 dark:border-gray-500">
            <div className="flex gap-4 items-center">
              <Avatar className="h-12 w-12">
                <AvatarImage />
                <AvatarFallback className="bg-primary">
                  <BsFillPlusSquareFill className="text-lg sm:text-xl text-white" />
                </AvatarFallback>
              </Avatar>

              <span className="flex flex-col gap-[2px]">
                <h6 className="text-base font-semibold dark:text-white tracking-wider">
                  Submit a job post
                </h6>
                <p className="text-gray-500 dark:text-gray-400 text-[13.5px] tracking-wide">
                  Create a post and get custom offers.
                </p>
              </span>
            </div>

            <button
              className="px-8 py-2 rounded-xl text-sm text-white"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #9746FF 0%, #DA95FF 100%)",
              }}
            >
              Submit a Job
            </button>
          </span>

          <span className="w-full bg-white dark:bg-[#101010] flex justify-between items-center px-6 py-8 rounded-2xl border border-gray-400 dark:border-gray-500">
            <div className="flex gap-4 items-center">
              <Avatar className="h-12 w-12">
                <AvatarImage />
                <AvatarFallback className="bg-primary">
                  <BsPersonVcardFill className="text-lg sm:text-xl text-white" />
                </AvatarFallback>
              </Avatar>

              <span className="flex flex-col gap-[2px]">
                <h6 className="text-base font-semibold dark:text-white tracking-wider">
                  Earn money through referrals
                </h6>
                <p className="text-gray-500 dark:text-gray-400 text-[13.5px] tracking-wide">
                  Tell us a bit about your business.
                </p>
              </span>
            </div>

            <button
              className="px-8 py-2 rounded-xl text-sm text-white"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #9746FF 0%, #DA95FF 100%)",
              }}
            >
              Commission
            </button>
          </span>
        </div>
      </div>
    </section>
  );
}
