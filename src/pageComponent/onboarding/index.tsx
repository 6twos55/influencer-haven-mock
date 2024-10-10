"use client";

import React, { useEffect, useState } from "react";
import { PiInfo, PiArrowRight, PiArrowLeft } from "react-icons/pi";
import { Radio } from "antd";
import confetti from "canvas-confetti";
import Button from "@/modules/Button";

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [selectedGender, setSelectedGender] = useState("");

  const handleGenderChange = (gender: string) => {
    setSelectedGender(gender);
  };
  const handleInfluencer = () => {
    setStep(2);
  };

  const handleConfetti = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];

    const frame = () => {
      if (Date.now() > end) return;

      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });

      requestAnimationFrame(frame);
    };

    frame();
  };

  useEffect(() => {
    handleConfetti();
  }, []);

  return (
    <div className="flex items-center justify-center h-[90dvh] overflow-scroll">
      {step === 1 && (
        <div className="flex w-full gap-[2rem] md:w-[65%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex-col md:gap-2 flex">
            <span className="font-bold text-xl md:text-3xl md:w-[90%] lg:text-4xl font-raleway">
              Your account has been created! 🎉
            </span>
            <div className="text-[#2b2b2b] font-bold md:text-xl">
              - How do you want to use Influencer Haven?
            </div>
          </div>

          <div className="flex items-center justify-center w-full flex-col gap-3 md:flex-row">
            <div className="bg-[#F9F9F9] overflow-hidden relative group cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center">
              <div className="font-bold w-[80%] md:text-xl items-center text-center flex justify-center flex-1">
                I want to find an influencer
              </div>
              <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                <PiArrowRight color="white" />
              </div>
            </div>

            <div
              onClick={handleInfluencer}
              className="bg-[#F9F9F9] overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center"
            >
              <div className="font-bold md:text-xl items-center flex text-center justify-center flex-1">
                {`I'm an Influencer`}
              </div>
              <div className="flex mb-1 items-center gap-1 text-sm text-[#5C5C5C] ">
                <PiInfo />
                Minimum followers: 1,000
              </div>
              <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                <PiArrowRight color="white" />
              </div>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex w-full md:gap-[2rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex-col gap-3 flex w-full">
            <div className="bg-[#D9D9D9] w-fit rounded-full cursor-pointer px-4 py-2">
              <PiArrowLeft />
            </div>
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              What's your gender?
            </span>
          </div>

          <div
            className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
              selectedGender === "Female" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("Female")}
          >
            <Radio checked={selectedGender === "Female"} />
            <span>Female</span>
          </div>
          <div
            className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
              selectedGender === "Male" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("Male")}
          >
            <Radio checked={selectedGender === "Male"} />
            <span>Male</span>
          </div>
          <div
            className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
              selectedGender === "Others" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("Others")}
          >
            <Radio checked={selectedGender === "Others"} />
            <span>Others</span>
          </div>

          <Button variant="large">Continue</Button>
        </div>
      )}
    </div>
  );
};

export default Onboarding;
