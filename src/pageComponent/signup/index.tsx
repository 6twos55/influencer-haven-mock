"use client";

import React, { useState } from "react";
import Button from "@/modules/Button";
import Input from "@/modules/Input";
import { PiUserFill, PiPlus } from "react-icons/pi";

const SignUp = () => {
  const [step, setStep] = useState(1);

  const initialValue = {
    email: " ",
    password: "",
    referral: ""
  };


  const handleSignUpClick = () => {
    setStep(2);
  };

  const handleContinueClick = () => {
    setStep(3);
  };

  return (
    <div className="flex items-center justify-center h-[90dvh] overflow-scroll">
      {step === 1 && (
        <div className="flex w-full gap-4 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0 ">
          <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway ">
            Create Your Profile
          </span>

          <div className="flex flex-col gap-3 w-full">
            <Input placeholder="Email" type="email" />
            <Input placeholder="Password" type="password" />
            <Input placeholder="Referral Code (Optional)" type="text" />
          </div>

          <Button variant="large" onClick={handleSignUpClick}>
            Sign Up
          </Button>

          <div className="relative w-full flex items-center justify-center py-4">
            <div className="border-b w-full border-[#ccc]"></div>
            <div className="absolute px-[1rem] bg-white text-[14px] w-fit font-medium text-[#888] ">
              OR
            </div>
          </div>
          <div className="flex border hover:bg-[#f9f0ffb2] border-[#888] cursor-pointer w-full md:w-[80%] justify-center py-3 rounded-lg ">
            Sign up with Google
          </div>

          <span className="text-[12px] text-[#5C5C5C]">
            By signing up, you agree to our{" "}
            <span className="text-primary cursor-pointer underline">Terms</span>{" "}
            and{" "}
            <span className="text-primary cursor-pointer underline">
              Privacy Policy
            </span>
            .
          </span>
        </div>
      )}

      {step === 2 && (
        <div className="flex w-full gap-7 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0 ">
          <div className="flex-col gap-2 flex">
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway ">
              Verify your email
            </span>
            <div className="text-sm text-[#5C5C5C]">
              We sent an email to{" "}
              <span className="font-semibold">testing2@mailinator.com</span>.
              Check your inbox and enter the 6-digit code to verify your email
            </div>
          </div>
          <Input placeholder="6-digit code" type="number" />
          <Button variant="large" onClick={handleContinueClick}>
            Continue
          </Button>
          <span className="text-[#5C5C5C]">I didn't receive an email</span>
        </div>
      )}

      {step === 3 && (
        <div className="flex w-full gap-[2rem] md:w-[60%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0 ">
          <div className="flex-col gap-2 flex w-full">
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway ">
              Fill in your account details
            </span>
            <div className=" flex gap-3 items-center">
              <div className="p-5 cursor-pointer relative bg-[#C5C5C5] rounded-full w-fit">
                <PiUserFill size={24} />
                <div className="absolute bg-white bottom-0 right-0 p-1 border-[#C5C5C5] rounded-full w-fit border">
                  <PiPlus size={10} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Samuel Meshach</span>
                <span className="text-[#5C5C5C]">@Mexzy</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full">
            <div className="flex gap-3 flex-col md:flex-row">
              <Input placeholder="First Name" type="text" />
              <Input placeholder="Last Name" type="text" />
            </div>
            <Input placeholder="Username" type="text" />
          </div>
          <Button variant="large" href="/onboarding">
            Continue
          </Button>
        </div>
      )}
    </div>
  );
};

export default SignUp;
