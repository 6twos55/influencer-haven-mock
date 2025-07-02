"use client";

import { RootState } from "@/store";
import { IoSearch, IoWalletOutline } from "react-icons/io5";
import { useSelector } from "react-redux";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export const ReferPage = () => {
  const userData = useSelector((state: RootState) => state.auth);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(userData.referrals.referralId);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Referral ID copied to clipboard.",
    });
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <main className="">
      <section className="w-full h-[48vh] xs:h-[35vh] sm:h-[40vh] md:h-[50vh] lg:h-[70vh] bg-[url('/referbanner.png')] bg-cover bg-top relative">
        <div
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 0, 0, 0.289), rgba(0, 0, 0, 0.5))",
          }}
          className="absolute z-10 inset-0 h-full"
        ></div>

        <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 justify-center h-full">
          <div className="w-[100%] z-20 xs:w-[83%] sm:w-[64%] md:w-[57%] lg:w-[60%] xl:w-[50%] pl-4 lg:pl-8 xl:pl-14 pr-1 sm:pr-0 flex flex-col gap-2 lg:gap-4">
            <h1 className="text-[#fff] text-[24px] sm:text-[30px] md:text-[36px] lg:text-[48px] xl:text-[60px] font-semibold py-2 leading-none">
              Earn 2% sales from Every Influencer You Refer to Influencer Haven
            </h1>

            <p
              className="text-[#E5E5FF] text-sm sm:text-[15px] md:text-[16px] xl:text-[19px] leading-snug lg:leading-6"
              style={{ letterSpacing: "0.2px" }}
            >
              Welcome to your dashboard. Earn 2% of every influencer&apos;s
              sales that sign up through your referral, and enjoy lifetime
              commissions!
            </p>
          </div>
        </div>
      </section>

      <section className="flex flex-col lg:flex-row items-start lg:justify-between gap-8 md:gap-14 py-10 px-4 sm:px-10 md:px-[6rem]">
        <div className="lg:w-[50%] w-full flex flex-col gap-3 justify-between lg:px-6">
          <div className="flex flex-col border border-[#888] p-2 md:p-4 rounded-lg ">
            <span className="text-lg lg:text-xl xl:text-[26px] font-medium">
              Total Commission
            </span>
            <span className="text-[50px] sm:text-[60px] lg:text-[78px] xl:text-[80px] font-bold">
              ${userData.balance.refferalBalance}
              <span className="text-[12px] lg:text-[18px]">.00</span>
            </span>
          </div>
          <div className="flex flex-col border border-[#888] p-2 md:p-4 rounded-lg ">
            <span className="text-lg lg:text-[20px] xl:text-[26px] font-medium">
              Total Referrals
            </span>
            <span className="text-[30px] sm:text-[50px] lg:text-[68px] xl:text-[70px] font-semibold">
              {userData.referrals.totalReferred}{" "}
              <span className="text-[16px] lg:text-[18px] font-normal text-[#888] dark:text-[#b2b5b8]">
                {userData.referrals.totalReferred === 1
                  ? "Referral"
                  : "Referrals"}
              </span>
            </span>
          </div>
        </div>

        <div className="lg:w-[50%] flex flex-col items-center bg-gray-100 dark:bg-[#111827] rounded-xl shadow-md dark:shadow-none shadow-gray-300 ">
          <div className="flex flex-col gap-5 w-full lg:p-[2rem] md:p-[1.5rem] p-[1rem]">
            <div className="flex flex-col gap-2">
              <p className="text-gray-700 dark:text-white text-sm md:text-base font-medium">
                Personal Referral Code
              </p>

              <span className="flex w-full">
                <div className="w-[90%] sm:flex-1 p-3 rounded-l-xl border border-gray-300 dark:border-[#888] font-semibold text-sm md:text-base">
                  {userData.referrals.referralId}
                </div>
                <button onClick={handleCopy} className="p-3 px-4 sm:px-5 bg-primary text-white rounded-r-xl text-sm md:text-base font-medium">
                  Copy
                </button>
              </span>
            </div>

            <p className="dark:text-gray-300">
              Share your referral code with friends, and if an influencer signs
              up successfully using your code, {`you'll`} earn{" "}
              <b>2% of every sale they make!</b>
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10 mb-20 px-2 md:px-10 lg:px-20">
        <h2 className="text-2xl text-center md:text-3xl font-bold mb-8 md:mb-12">
          How to earn through referrals
        </h2>

        <span className="flex flex-col md:flex-row gap-3 sm:gap-5">
          <div className="relative p-5 flex-1">
            <div className="absolute top-0 left-0 bg-gray-800 dark:bg-primary text-white rounded-full w-10 h-10 md:w-11 md:h-11 flex items-center justify-center text-sm sm:text-base lg:text-[17px] font-bold">
              1
            </div>

            <div className="p-6 bg-gray-100 dark:bg-gray-900 rounded-lg shadow-md md:h-[190px] lg:h-[164px] xl:h-36">
              <span className="flex items-center gap-1 md:gap-2 mb-3">
                <IoSearch className="text-[2rem]" />
                <h3 className="text-lg md:text-xl font-semibold">
                  Invite friends
                </h3>
              </span>

              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
                Invite your friends to join Influencer Haven, share
                your unique referral code, or simply get the word out on social
                media platforms.
              </p>
            </div>
          </div>

          <div className="relative p-5 flex-1">
            <div className="absolute top-0 left-0 bg-gray-800 dark:bg-primary text-white rounded-full w-10 h-10 md:w-11 md:h-11 flex items-center justify-center text-sm sm:text-base lg:text-[17px] font-bold">
              2
            </div>

            <div className="p-6 bg-gray-100 dark:bg-gray-900 rounded-lg shadow-md md:h-[190px] lg:h-[164px] xl:h-36">
              <span className="flex items-center gap-1 md:gap-2 mb-3">
                <IoWalletOutline className="text-[2rem]" />
                <h3 className="text-lg md:text-xl font-semibold">
                  Earn 2% of invitee sales
                </h3>
              </span>

              <p className="text-sm md:text-base text-gray-600 dark:text-gray-300">
                Earn 2% of every influencer&apos;s sales that sign up through
                your referral,
              </p>
            </div>
          </div>
        </span>
      </section>
    </main>
  );
};
