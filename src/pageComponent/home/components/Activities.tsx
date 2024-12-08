"use client";

import { Button } from "@/components/ui/button";
import InputsAndSearch from "@/modules/home/InputsAndSearch";
import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import { useRouter } from "next/navigation";

export const Activities = () => {
  const [user, setUser] = useState("Influencer");
  const router = useRouter();

  const handleNavigateToProfile = () => {
    router.replace("/profile");
  };
  return (
    <section className="px-3 lg:px-8 xl:px-16 mt-6 lg:mt-10 sm:mt-8 mb-12 sm:mb-4 md:mb-20 lg:mb-24">
      <Button
        onClick={handleNavigateToProfile}
        className="flex justify-between w-full !bg-[#F8D7DA] border !border-[#F1AEB5] !text-black text-[13.5px] sm:text-[15px] md:text-base md:py-3 mb-6 sm:mb-8 lg:mb-10"
      >
        <p>Complete your profile</p>
        <BsArrowRight className="text-base sm:text-lg" />
      </Button>

      {user === "Influencer" && (
        <span className="flex flex-col sm:flex-row justify-between gap-4 lg:gap-7 mb-9 sm:mb-11">
          <div className="w-full md:w-[70%] flex gap-[5px] justify-between items-center border-2 border-gray-300 hover:border-primary rounded-xl p-2 sm:p-[10px] md:p-3">
            <p className="text-[13.5px] sm:text-[15px] md:text-base">
              Complete your profile
            </p>

            <Button className="flex items-center gap-1 !bg-[#ADFFBF] !text-black !py-1 !px-2 sm:!px-3">
              <p className="text-[13.5px] sm:text-[14px] md:text-[15px] lg:text-base">
                Complete
              </p>
              <BsArrowRight className="text-base sm:text-lg" />
            </Button>
          </div>

          <div className="w-full flex gap-[5px] justify-between items-center border-2 border-gray-300 hover:border-primary rounded-xl p-2 sm:p-[10px] md:p-3">
            <p className="text-[13.5px] sm:text-[15px] md:text-base">
              Find your first client
            </p>

            <Button className="flex items-center gap-1 !bg-primary !text-black !py-1 !px-2 sm:!px-3">
              <p className="text-[13.5px] sm:text-[14px] md:text-[15px] lg:text-base">
                Search
              </p>
              <BsArrowRight className="text-base sm:text-lg" />
            </Button>
          </div>
        </span>
      )}

      <span className="h-[265px] sm:h-56 md:h-52 w-full flex flex-col gap-6 md:gap-10 items-center">
        <h1
          className="text-[24px] sm:text-[35px] md:text-[40px] lg:text-5xl font-bold text-center text-transparent bg-clip-text !leading-[1.2]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #DA95FF 21%, #9746FF 63%)",
          }}
        >
          Shaping Influence by Design
        </h1>

        <InputsAndSearch />
      </span>
    </section>
  );
};
