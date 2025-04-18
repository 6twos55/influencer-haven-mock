import { Button } from "@/components/ui/button";
import React from "react";

const AccountInfo = () => {
  return (
    <div>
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
    </div>
  );
};

export default AccountInfo;
