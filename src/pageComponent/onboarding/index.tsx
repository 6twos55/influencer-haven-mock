"use client";

import React, { useEffect, useState } from "react";
import { PiInfo, PiArrowRight } from "react-icons/pi";
import confetti from "canvas-confetti";
import Influencer from "./components/Influencer";
import FindInfluencer from "./components/FindInfluencer";
import { useTheme } from "next-themes";

const Onboarding = () => {
  const [selectedComponent, setSelectedComponent] = useState<
    "influencer" | "findInfluencer" | null
  >(null);

  const { theme } = useTheme();

  const handleSelect = (component: "influencer" | "findInfluencer") => {
    setSelectedComponent(component);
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
    <div className="flex items-center justify-center w-full ">
      <div className="absolute hidden dark:flex z-0 top-[-25%] w-[70vw] h-[35vh] rounded-b-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="absolute hidden dark:flex border z-0 right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="absolute hidden dark:flex border z-0 left-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="flex z-[3] w-full items-center justify-center h-[90dvh] overflow-scroll">
        {selectedComponent === null && (
          <div className="flex w-full gap-[2rem] md:w-[65%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
            <div className="flex-col md:gap-2 flex">
              <span className="font-bold text-xl md:text-3xl md:w-[90%] lg:text-4xl font-raleway">
                Your account has been created! 🎉
              </span>
              <div className="font-bold md:text-xl">
                - How do you want to use Influencer Haven?
              </div>
            </div>

            <div className="flex items-center justify-center w-full flex-col gap-3 md:flex-row">
              <div
                //       onClick={() => handleSelect("findInfluencer")}
                className={`dark:bg-[#13141e] bg-[#F9F9F9] overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center`}
              >
                <div className="font-bold w-[80%] md:text-xl items-center text-center flex justify-center flex-1">
                  I want to find an influencer
                </div>
                <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                  <PiArrowRight color="white" />
                </div>
              </div>

              <div
                onClick={() => handleSelect("influencer")}
                className={`dark:bg-[#13141e] bg-[#F9F9F9] overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center`}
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

        {selectedComponent === "influencer" && (
          <Influencer goBack={() => setSelectedComponent(null)} />
        )}
        {selectedComponent === "findInfluencer" && <FindInfluencer />}
      </div>
    </div>
  );
};

export default Onboarding;
