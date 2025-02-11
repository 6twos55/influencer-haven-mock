"use client";

import { RootState } from "@/store";
import { IoSearch, IoWalletOutline } from "react-icons/io5";
import { useSelector } from "react-redux";

export const ReferPage = () => {
  const userData = useSelector((state: RootState) => state.auth);

  return (
    <main className="">
      <section className="w-full h-[48vh] xs:h-[35vh] sm:h-[40vh] md:h-[50vh] lg:h-[70vh]  bg-[url('/referbanner.png')] bg-cover bg-top relative">
        <div
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 0, 0, 0.289), rgba(0, 0, 0, 0.5))",
          }}
          className="absolute z-10 inset-0  h-full"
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

      <section className="flex flex-col gap-8 md:gap-14 py-20 px-4 sm:px-10 md:px-24 lg:px-40 xl:px-52">
        <span className="flex gap-10 sm:gap-0 justify-between items-center lg:px-6">
          <div className="flex flex-col gap-0 items-center">
            <h2 className="text-lg md:text-xl lg:text-2xl xl:text-[26px] font-bold">
              Total Commission
            </h2>
            <h1 className="text-[50px] sm:text-[60px] lg:text-[78px] xl:text-[80px] font-bold">
              ${userData.balance.refferalBalance}
            </h1>
          </div>
          <div className="flex flex-col gap-0 items-center">
            <h2 className="text-lg md:text-xl lg:text-2xl xl:text-[26px] font-bold">
              Total Referrals
            </h2>
            <h1 className="text-[50px] sm:text-[60px] lg:text-[78px] xl:text-[80px] font-bold">
              {userData.referrals.totalReferred}
            </h1>
          </div>
        </span>

        <span className="flex flex-col items-center bg-gray-100 dark:bg-[#111827] rounded-2xl shadow-md dark:shadow-none shadow-gray-300 pt-5 md:pt-8 pb-12 md:pb-[70px] px-4 sm:px-12 md:px-16 lg:px-28 xl:px-32">
          <div className="flex flex-col gap-5 w-full">
            <div className="flex flex-col gap-2">
              <p className="text-gray-700 dark:text-white text-sm md:text-base font-medium">
                Invite friends through email
              </p>

              <span className="flex w-full">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-[90%] sm:flex-1 p-3 rounded-l-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm md:text-base"
                />
                <button className="p-3 px-4 sm:px-5 bg-primary text-white rounded-r-xl text-sm md:text-base font-semibold">
                  Send
                </button>
              </span>
            </div>

            <div className="relative my-5 border-t w-full flex items-center justify-center">
              <div className="w-full border-t border-[#888]"></div>
              <span className="absolute bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-white px-4">
                OR
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-gray-700 dark:text-white text-sm md:text-base font-medium">
                share your personal referral link
              </p>

              <span className="flex w-full">
                <input
                  type="text"
                  placeholder="https://www.ihaven.vip/pe/qBR2zV"
                  className="w-[90%] sm:flex-1 p-3 rounded-l-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm md:text-base"
                />
                <button className="p-3 px-4 sm:px-5 bg-primary text-white rounded-r-xl text-sm md:text-base font-semibold">
                  Copy
                </button>
              </span>
            </div>
          </div>
        </span>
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

              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
                Invite your friends to join Influencer Haven via email, share
                your unique referral link, or simply get the word out on social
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

              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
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
