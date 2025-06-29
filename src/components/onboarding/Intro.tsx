"use client";
import React from "react";
import { useOnboarding } from "./OnboardingContext";
import { useTheme } from "next-themes";

const Intro = () => {
  const { nextStep, closeOnboarding } = useOnboarding();
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div
        className={`rounded-lg p-6 sm:p-8 max-w-md text-center mx-auto ${
          theme === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <h2 className="text-xl sm:text-2xl font-bold mb-2">
          Welcome to Influencer Haven!
        </h2>
        <p className="text-sm sm:text-base mb-8 sm:mb-10">
          Let us guide you through the key features of our platform.
        </p>
        <div className="flex justify-center space-x-4">
          <button
            onClick={closeOnboarding}
            className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm sm:text-base"
          >
            Skip
          </button>
          <button
            onClick={nextStep}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm sm:text-base"
          >
            Start Tour
          </button>
        </div>
      </div>
    </div>
  );
};

export default Intro;
