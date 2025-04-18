"use client";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GoPerson, GoShieldLock, GoTrash } from "react-icons/go";
import {
  HiOutlineQuestionMarkCircle,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import { PiAt } from "react-icons/pi";
import { TbMessage2Cog } from "react-icons/tb";
import { FiMenu } from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";
import TwoFactorAuth from "./components/TwoFactorAuth";

const SettingsPage = () => {
  const pages = [1, 2, 3, 4, 5, 6, 7];
  const [currentPage, setCurrentPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const handlePageChange = (page: number) => {
    if (page <= pages.length) {
      setCurrentPage(page);
      setSidebarOpen(false);
    }
  };

  return (
    <main className="relative flex flex-col md:flex-row gap-5 lg:gap-6 xl:gap-8 p-0 sm:p-4 md:p-5 lg:p-6 xl:p-9 h-[91vh] lg:h-[87.6vh] dark:bg-[#1a1a1a]">
      <div className="md:hidden flex items-center gap-3 mt-6 sm:mt-4 ml-4 sm:ml-0">
        <Button
          variant="outline"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="h-8 px-3"
        >
          <FiMenu className="w-3 h-3 sm:w-5 sm:h-5" />
        </Button>

        <h2 className="text-[17px] sm:text-lg font-bold">Settings</h2>
      </div>

      {sidebarOpen && (
        <div className="md:hidden absolute inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black opacity-20"
            onClick={() => setSidebarOpen(false)}
          ></div>

          <aside className="relative w-4/5 max-w-xs h-full flex flex-col gap-8 py-6 px-2 sm:px-4 bg-[#EDEDED] dark:bg-[#121212]">
            <h2 className="text-base xs:text-[17px] sm:text-lg md:text-xl font-bold !leading-none">
              Settings
            </h2>
            <div className="flex flex-col gap-3 font-medium">
              <span
                onClick={() => handlePageChange(1)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 1 && "bg-primary  text-white"
                }`}
              >
                <GoPerson />
                <p>Account Information</p>
              </span>
              <span
                onClick={() => handlePageChange(2)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 2 && "bg-primary  text-white"
                }`}
              >
                <PiAt />
                <p>Social Accounts</p>
              </span>
              <span
                onClick={() => handlePageChange(3)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 3 && "bg-primary  text-white"
                }`}
              >
                <HiOutlineQuestionMarkCircle />
                <p>Privacy & Accessibility</p>
              </span>
              <span
                onClick={() => handlePageChange(4)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 4 && "bg-primary  text-white"
                }`}
              >
                <TbMessage2Cog />
                <p>Message Settings</p>
              </span>
              <span
                onClick={() => handlePageChange(5)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 5 && "bg-primary  text-white"
                }`}
              >
                <GoShieldLock />
                <p>Security Management</p>
              </span>
              <span
                onClick={() => handlePageChange(6)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 6 && "bg-primary  text-white"
                }`}
              >
                <HiOutlineWrenchScrewdriver />
                <p>Preferences</p>
              </span>
              <span
                onClick={() => handlePageChange(7)}
                className={`flex items-center gap-2.5 py-3 pl-2 sm:pl-4 text-sm rounded-md hover:cursor-pointer ${
                  currentPage === 7 && "bg-primary  text-white"
                }`}
              >
                <GoTrash />
                <p>Delete Account</p>
              </span>
            </div>
          </aside>
        </div>
      )}

      <aside className="hidden md:flex w-[35%] lg:w-[30%] h-full flex-col gap-8 py-8 rounded-xl bg-[#EDEDED] dark:bg-[#121212]">
        <h2 className="text-[15px] xs:text-[17px] sm:text-lg md:text-xl pl-6 lg:pl-8 font-bold !leading-none">
          Settings
        </h2>

        <div className="font-medium text-sm">
          <span
            onClick={() => handlePageChange(1)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 1 && "bg-primary text-white"
            }`}
          >
            <GoPerson />
            <p>Account Information</p>
          </span>
          <span
            onClick={() => handlePageChange(2)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 2 && "bg-primary text-white"
            }`}
          >
            <PiAt />
            <p>Social Accounts</p>
          </span>
          <span
            onClick={() => handlePageChange(3)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 3 && "bg-primary text-white"
            }`}
          >
            <HiOutlineQuestionMarkCircle />
            <p>Privacy & Accessibility</p>
          </span>
          <span
            onClick={() => handlePageChange(4)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 4 && "bg-primary text-white"
            }`}
          >
            <TbMessage2Cog />
            <p>Message Settings</p>
          </span>
          <span
            onClick={() => handlePageChange(5)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 5 && "bg-primary text-white"
            }`}
          >
            <GoShieldLock />
            <p>Security Management</p>
          </span>
          <span
            onClick={() => handlePageChange(6)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 6 && "bg-primary text-white"
            }`}
          >
            <HiOutlineWrenchScrewdriver />
            <p>Preferences</p>
          </span>
          <span
            onClick={() => handlePageChange(7)}
            className={`flex items-center gap-2.5 py-4 pl-6 lg:pl-8 hover:cursor-pointer transition-all duration-200 ${
              currentPage === 7 && "bg-primary text-white"
            }`}
          >
            <GoTrash />
            <p>Delete Account</p>
          </span>
        </div>
      </aside>

      <section className="w-full md:w-[70%] xl:w-full h-fit max-h-full overflow-y-auto scrollable flex flex-col py-8 px-5 sm:px-6  lg:p-8 sm:rounded-xl bg-[#EDEDED] dark:bg-[#121212]">
        <header className="lg:w-[70%] flex flex-col gap-1 lg:gap-2 pb-5 border-b border-b-[#BCBCBC]">
          <h2 className="text-base sm:text-lg md:text-xl font-bold !leading-none">
            {currentPage === 1
              ? "Account Information"
              : currentPage === 2
              ? "Social Accounts"
              : currentPage === 3
              ? "Privacy & Accessibility"
              : currentPage === 4
              ? "Message Settings"
              : currentPage === 5
              ? "Security Management"
              : currentPage === 6
              ? "Preferences"
              : currentPage === 7
              ? "Delete Account"
              : ""}
          </h2>
          <sub className="text-xs md:text-[13px] text-[#5F5F5F] dark:text-gray-400 leading-snug">
            {currentPage === 1
              ? "Manage or edit your account"
              : currentPage === 2
              ? "Connect your social accounts"
              : currentPage === 3
              ? "Set privacy base on interactions"
              : currentPage === 4
              ? "Set and manage your chat based on interaction"
              : currentPage === 5
              ? "Manage your security and connected devices"
              : currentPage === 6
              ? "Set and manage your preferences"
              : currentPage === 7
              ? "Delete your account"
              : ""}
          </sub>
        </header>

        <div className="lg:w-[70%] mt-8 text-sm">
          {currentPage === 1 && (
            <div className="flex flex-col gap-14">
              <div className="flex flex-col gap-6">
                <span className="flex flex-col gap-2">
                  <p className="font-medium">Username</p>
                  <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                    @alex_berber124
                  </p>
                </span>
                <span className="flex flex-col gap-2">
                  <p className="font-medium">Full Name</p>
                  <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                    Alex Berbery
                  </p>
                </span>
                <span className="flex flex-col gap-2">
                  <p className="font-medium">E-mail Address</p>
                  <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                    alexberberry124@whatever.com
                  </p>
                </span>
                <span className="flex flex-col xs:flex-row gap-3 xs:gap-5 justify-between">
                  <div className="flex flex-col gap-2">
                    <p className="font-medium">Password</p>
                    <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                      Set a unique password for a better protection
                    </p>
                  </div>

                  <Button className="text-[13px] xl:text-sm w-fit">
                    Change Password
                  </Button>
                </span>
              </div>

              <footer className="flex flex-col gap-1 lg:gap-1.5 pt-5 border-t border-t-[#BCBCBC]">
                <p className="font-medium">Account created date</p>
                <p className="text-[13px]">24 April, 2025</p>
              </footer>
            </div>
          )}

          {currentPage === 2 && (
            <div className="flex flex-col gap-9">
              <span className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="text-primary bg-[#E2D6F1] p-3 rounded-full">
                    <FaXTwitter />
                  </div>
                  <span className="flex flex-col gap-1">
                    <p className="font-medium">Twitter</p>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Not connected
                    </p>
                  </span>
                </div>

                <Button
                  variant="outline"
                  className="text-primary dark:text-primary border-none shadow-none hover:bg-inherit text-[13px] xl:text-sm"
                >
                  Add
                </Button>
              </span>

              <span className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="text-primary bg-[#E2D6F1] p-3 rounded-full">
                    <FaInstagram />
                  </div>
                  <span className="flex flex-col gap-1">
                    <p className="font-medium">Instagram</p>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Connected
                    </p>
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="text-primary dark:text-primary border-none shadow-none hover:bg-inherit text-[13px] xl:text-sm"
                >
                  Remove
                </Button>
              </span>

              <span className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="text-primary bg-[#E2D6F1] p-3 rounded-full">
                    <FaYoutube />
                  </div>
                  <span className="flex flex-col gap-1">
                    <p className="font-medium">Youtube</p>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Not connected
                    </p>
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="text-primary dark:text-primary border-none shadow-none hover:bg-inherit text-[13px] xl:text-sm"
                >
                  Add
                </Button>
              </span>

              <span className="flex justify-between items-center">
                <div className="flex items-center gap-2.5">
                  <div className="text-primary bg-[#E2D6F1] p-3 rounded-full">
                    <FaTiktok />
                  </div>
                  <span className="flex flex-col gap-1">
                    <p className="font-medium">Tiktok</p>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Connected
                    </p>
                  </span>
                </div>
                <Button
                  variant="outline"
                  className="text-primary dark:text-primary border-none shadow-none hover:bg-inherit text-[13px] xl:text-sm"
                >
                  Remove
                </Button>
              </span>
            </div>
          )}

          {currentPage === 3 && (
            <div>
              <span className="flex justify-between gap-2">
                <span className="flex flex-col gap-1">
                  <p className="font-medium">Vacation Mode</p>
                  <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                    Take a break, work can wait - time to unwind!
                  </p>
                </span>

                <Switch />
              </span>
            </div>
          )}

          {currentPage === 4 && <div>No message settings available yet</div>}

          {currentPage === 5 && (
            <div>
              <span className="flex justify-between gap-2">
                <span className="flex flex-col gap-1">
                  <p className="font-medium">Google Authenticator (2FA)</p>
                  <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                    Use the Authenticator to get verification codes for better
                    security
                  </p>
                </span>

               

                <TwoFactorAuth />
              </span>
            </div>
          )}

          {currentPage === 6 && (
            <div>
              <span className="flex flex-col gap-1">
                <p className="font-medium">Notifications</p>
                <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                  Manage your notifications
                </p>
              </span>

              <section className="flex flex-col gap-8 my-8 md:my-10">
                <span className="flex gap-2.5">
                  <Checkbox id="email" className="w-3.5 h-3.5" />
                  <div className="flex flex-col gap-2 leading-none">
                    <label htmlFor="email" className="font-medium">
                      Email notifications
                    </label>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Enable to receive notifications when you add a new email
                      to your account
                    </p>
                  </div>
                </span>

                <span className="flex gap-2.5">
                  <Checkbox id="login" className="w-3.5 h-3.5" />
                  <div className="flex flex-col gap-2 leading-none">
                    <label htmlFor="login" className="font-medium">
                      Login notifications
                    </label>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Enable to receive notifications when you log in with a new
                      device
                    </p>
                  </div>
                </span>

                <span className="flex gap-2.5">
                  <Checkbox id="account" className="w-3.5 h-3.5" />
                  <div className="flex flex-col gap-2 leading-none">
                    <label htmlFor="account" className="font-medium">
                      Account notifications
                    </label>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Enable to receive notifications for account actions
                    </p>
                  </div>
                </span>

                <span className="flex gap-2.5">
                  <Checkbox id="activity" className="w-3.5 h-3.5" />
                  <div className="flex flex-col gap-2 leading-none">
                    <label htmlFor="activity" className="font-medium">
                      Activity notifications
                    </label>
                    <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
                      Enable notifications for activities based on posts or
                      other info
                    </p>
                  </div>
                </span>
              </section>
            </div>
          )}

          {currentPage === 7 && (
            <div>
              <p className="font-semibold text-[15px] mb-8">Activity Log</p>

              <div className="flex flex-col gap-10">
                <span className="flex justify-between">
                  <div className="flex flex-col gap-1.5">
                    <p className="font-medium">Google Chrome 112</p>
                    <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                      Active 2h ago
                    </p>
                  </div>

                  <Button className="text-[13px] xl:text-sm">Remove</Button>
                </span>

                <span className="flex justify-between">
                  <div className="flex flex-col gap-1.5">
                    <p className="font-medium">iPhone 12</p>
                    <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                      Active 30m ago
                    </p>
                  </div>

                  <Button className="text-[13px] xl:text-sm">Remove</Button>
                </span>

                <span className="flex justify-between">
                  <div className="flex flex-col gap-1.5">
                    <p className="font-medium">Google Chrome 130</p>
                    <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
                      Active 24h ago
                    </p>
                  </div>

                  <Button className="text-[13px] xl:text-sm">Remove</Button>
                </span>
              </div>

              <div className="my-16">
                <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px] mb-8">
                  When you delete your account, you lose access to IH account
                  services, and we permanently delete your personal data. You
                  can cancel the deletion for 14 days
                </p>

                <span className="flex items-start gap-2 mb-6">
                  <Checkbox id="confirm_delete" className="w-3 h-3" />
                  <label
                    htmlFor="confirm_delete"
                    className="text-[#5F5F5F] dark:text-gray-400 text-[13px] leading-tight"
                  >
                    Confirm that I want to delete my account
                  </label>
                </span>

                <span className="flex gap-4 justify-end">
                  <Button
                    variant="outline"
                    className="text-[13px] text-primary"
                  >
                    Learn more
                  </Button>
                  <Button className="bg-red-500 hover:bg-red-600 text-[13px]">
                    Delete
                  </Button>
                </span>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default SettingsPage;
