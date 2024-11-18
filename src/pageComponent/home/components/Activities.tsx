"use client";

import Button from "@/modules/Button";
import InputsAndSearch from "@/modules/home/InputsAndSearch";
import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";

export const Activities = () => {
  const [user, setUser] = useState("Customer");

  return (
    <section className="px-4 lg:px-8 xl:px-16 mt-8 mb-24">
      <Button className="flex justify-between w-full !bg-[#F8D7DA] border !border-[#F1AEB5] !text-black py-3 mb-10">
        <p>Complete your profile</p>
        <BsArrowRight className="text-lg" />
      </Button>

      {user === "Influencer" && (
        <span className="flex justify-between gap-7 mb-11">
          <div className="w-[70%] flex justify-between items-center border-2 border-gray-300 rounded-xl p-3">
            <p>Complete your profile</p>

            <Button className="flex items-center gap-1 !bg-[#ADFFBF] !text-black !py-1 !px-3">
              <p>Complete</p>
              <BsArrowRight className="text-lg" />
            </Button>
          </div>

          <div className="w-full flex justify-between items-center border-2 border-gray-300 rounded-xl p-3">
            <p>Find your first client</p>

            <Button className="flex items-center gap-1 !bg-primary !text-black !py-1 !px-3">
              <p>Search</p>
              <BsArrowRight className="text-lg" />
            </Button>
          </div>
        </span>
      )}

      <span className="h-52 w-full flex flex-col gap-10 items-center">
        <h1
          className="text-5xl font-bold text-transparent bg-clip-text font-inter leading-tight"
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
