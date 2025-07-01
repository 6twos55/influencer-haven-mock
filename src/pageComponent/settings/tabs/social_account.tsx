import React from "react";
import { FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { FaXTwitter } from "react-icons/fa6";

const SocialAccount = () => {
  return (
    <>
      <div className="flex flex-col gap-9">
        <span className="flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <div className="text-primary bg-[#E2D6F1] p-3 rounded-full">
              <FaXTwitter />
            </div>
            <span className="flex flex-col gap-1">
              <p className="font-medium">Twitter</p>
              <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
              <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
              <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
              <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
    </>
  );
};

export default SocialAccount;
