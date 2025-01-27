"use client";

import { useState } from "react";
import { BsFillPlusSquareFill, BsPersonVcardFill } from "react-icons/bs";
import { useSelector } from "react-redux";
import { RootState } from "@/store/index";

export default function TopBanner() {
  const [user, setUser] = useState("Influencer");

  const userData = useSelector((state: RootState) => state.auth);
  console.log(userData);

  return (
    <section className="w-full h-[68vh] sm:h-[64vh] md:h-[76vh] lg:h-[78vh] xl:h-[80vh] bg-[url('/banner.png')] bg-cover bg-bottom relative pt-28 sm:pt-36 pb-5 sm:pb-8 md:pb-10 z-10">
      <div className="absolute inset-0 bg-black bg-opacity-0 dark:bg-opacity-80 h-full"></div>

      <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 lg:gap-[100px] xl:gap-32 justify-center sm:justify-end h-full">
        <div className="w-[83%] sm:w-[360px] md:w-[420px] lg:w-[500px] pl-3 sm:pl-5 md:pl-7 lg:pl-8 xl:pl-16">
          <h1 className="text-[#374A68] dark:text-[#E5E5FF] text-[24px] sm:text-[35px] md:text-[40px] lg:text-[44px] xl:text-5xl font-semibold py-2 leading-none">
            Welcome back, <span className="text-primary">Joseph</span>
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 md:gap-6 xl:gap-8 justify-between px-3 sm:px-5 md:px-7 lg:px-8 xl:px-16">
          <span className="w-full bg-white dark:bg-[#101010] flex flex-col sm:flex-row justify-between sm:items-center gap-4 px-3 sm:px-4 md:px-6 py-3 sm:py-5 md:py-6 lg:py-8 rounded-2xl border border-gray-400 dark:border-gray-500 shadow-md shadow-black/20">
            <div className="flex gap-2 sm:gap-4 items-center">
              <div className="h-8 sm:h-12 w-8 sm:w-12 flex items-center justify-center rounded-full bg-primary">
                <BsFillPlusSquareFill className="text-base sm:text-lg lg:text-xl text-white" />
              </div>

              <span className="flex flex-col gap-[2px] lg:gap-[3px]">
                <h6 className="text-sm sm:text-base xl:text-[17px] font-semibold dark:text-white tracking-wide dark:tracking-wider">
                  {user === "Influencer"
                    ? "Submit an offer"
                    : "Submit a job post"}
                </h6>

                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm tracking-wide">
                  {user === "Influencer"
                    ? "Create a new offer for your clients."
                    : "Create a post and get custom offers."}
                </p>
              </span>
            </div>

            <button
              className="px-8 py-2 rounded-xl text-xs sm:text-sm text-white"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #9746FF 0%, #DA95FF 100%)",
              }}
            >
              {user === "Influencer" ? "Submit offer" : "Submit a Job"}
            </button>
          </span>

          <span className="w-full bg-white dark:bg-[#101010] flex flex-col sm:flex-row justify-between sm:items-center gap-4 px-3 sm:px-4 md:px-6 py-3 sm:py-5 md:py-6 lg:py-8 rounded-2xl border border-gray-400 dark:border-gray-500 shadow-md shadow-black/20">
            <div className="flex gap-2 sm:gap-4 items-center">
              <div className="h-8 sm:h-12 w-8 sm:w-12 flex items-center justify-center rounded-full bg-primary">
                <BsPersonVcardFill className="text-base sm:text-lg lg:text-xl text-white" />
              </div>

              <span className="flex flex-col gap-[2px] lg:gap-[3px]">
                <h6 className="text-sm sm:text-base xl:text-[17px] font-semibold dark:text-white tracking-wide dark:tracking-wider">
                  Earn money through referrals
                </h6>
                <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm tracking-wide">
                  Tell us a bit about your business.
                </p>
              </span>
            </div>

            <button
              className="px-8 py-2 rounded-xl text-xs sm:text-sm text-white"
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
