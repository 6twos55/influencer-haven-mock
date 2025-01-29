"use client";

import { useState, useRef, useEffect } from "react";
import { FaChevronDown } from "react-icons/fa6";
import { FaChevronUp } from "react-icons/fa6";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function InputsAndSearch() {
  const [category, setCategory] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("Choose Platform"); // State to store the selected platform

  const triggerRef = useRef<HTMLDivElement>(null);
  const [triggerWidth, setTriggerWidth] = useState<number>(0);

  useEffect(() => {
    if (triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const handlePlatformSelect = (platform: string) => {
    setSelectedPlatform(platform);
    setIsOpen(false);
  };

  return (
    <div className="h-fit w-[100%] flex flex-col sm:flex-row gap-0">
      <div className="w-full px-4 py-3 sm:px-5 sm:py-5 rounded-t-2xl sm:rounded-s-3xl sm:rounded-none bg-white dark:bg-[#101010] flex flex-col gap-[2px] cursor-pointer border-2 border-primary">
        <label
          htmlFor="search"
          className="block font-semibold text-black text-sm sm:text-base md:text-[17px] dark:text-white"
        >
          Category
        </label>
        <input
          id="search"
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full focus:outline-none font-semibold text-[16px] sm:text-sm bg-transparent"
          placeholder={"Search for a category e.g crypto"}
        />
      </div>

      <DropdownMenu
        modal={false}
        open={isOpen}
        onOpenChange={(open) => setIsOpen(open)}
      >
        <DropdownMenuTrigger asChild>
          <div
            ref={triggerRef}
            className="w-full lg:w-[50%] px-4 py-3 sm:px-5 sm:py-5 bg-white dark:bg-[#101010] flex flex-col gap-[2px] cursor-pointer border-2 border-primary border-x-2 sm:border-x-0 border-y-0 sm:border-y-2"
          >
            <span className="block font-semibold text-black dark:text-white text-sm sm:text-base md:text-[17px]">
              Platform
            </span>
            <span className="font-semibold text-gray-400 text-sm sm:text-base flex justify-between">
              <p className="text-[13px] sm:text-sm md:text-[17px]">
                {selectedPlatform}
              </p>
              {isOpen ? (
                <FaChevronUp className="text-black dark:text-white" />
              ) : (
                <FaChevronDown className="text-black dark:text-white" />
              )}
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="text-black bg-white dark:bg-[#101010] dark:text-white rounded-xl md:rounded-2xl max-h-72 overflow-y-auto scrollable border-primary"
          align="start"
          style={{ width: `${triggerWidth}px` }}
        >
          <DropdownMenuItem
            className="cursor-pointer dark:hover:bg-gray-800"
            onClick={() => handlePlatformSelect("Any")}
          >
            Any
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer dark:hover:bg-gray-800"
            onClick={() => handlePlatformSelect("Instagram")}
          >
            Instagram
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer dark:hover:bg-gray-800"
            onClick={() => handlePlatformSelect("Tiktok")}
          >
            Tiktok
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer dark:hover:bg-gray-800"
            onClick={() => handlePlatformSelect("Twitter")}
          >
            Twitter
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer dark:hover:bg-gray-800"
            onClick={() => handlePlatformSelect("Youtube")}
          >
            Youtube
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <button className="bg-primary px-6 md:px-8 py-4 sm:py-0 w-full sm:w-auto h-full rounded-b-2xl sm:rounded-e-3xl sm:rounded-none hover:bg-purple-600 transition flex justify-center items-center">
        <p className="text-white text-sm sm:text-base md:text-xl font-semibold">
          Search
        </p>
      </button>
    </div>
  );
}
