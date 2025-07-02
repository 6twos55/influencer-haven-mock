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
import { Filters } from "../../../utils/type";

interface InputsAndSearchProps {
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export default function InputsAndSearch({ setFilters }: InputsAndSearchProps) {
  const categories = ["Any", "Crypto"];
  const platforms = ["Any", "Instagram", "Tiktok", "X", "Youtube"];

  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("");

  const categoryTriggerRef = useRef<HTMLDivElement>(null);
  const [categoryTriggerWidth, setCategoryTriggerWidth] = useState<number>(0);

  const platformTriggerRef = useRef<HTMLDivElement>(null);
  const [platformTriggerWidth, setPlatformTriggerWidth] = useState<number>(0);

  useEffect(() => {
    if (categoryTriggerRef.current) {
      setCategoryTriggerWidth(categoryTriggerRef.current.offsetWidth);
    }

    if (platformTriggerRef.current) {
      setPlatformTriggerWidth(platformTriggerRef.current.offsetWidth);
    }

  }, [categoryTriggerRef.current?.offsetWidth, platformTriggerRef.current?.offsetWidth]);

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isPlatformOpen, setIsPlatformOpen] = useState(false);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setIsCategoryOpen(false);
  };
  const handlePlatformSelect = (platform: string) => {
    setSelectedPlatform(platform);
    setIsPlatformOpen(false);
  };

  return (
    <div
      className="h-fit w-[100%] flex flex-col sm:flex-row gap-0"
      id="onboarding-search"
    >
      <DropdownMenu
        modal={false}
        open={isCategoryOpen}
        onOpenChange={(open) => setIsCategoryOpen(open)}
      >
        <DropdownMenuTrigger asChild>
          <div
            ref={categoryTriggerRef}
            className="w-full px-4 py-3 sm:px-5 sm:py-5 rounded-t-2xl sm:rounded-s-3xl sm:rounded-none bg-white dark:bg-[#101010] flex flex-col gap-[2px] sm:gap-[5px] cursor-pointer border-2 border-primary"
          >
            <span
              className="block font-semibold text-black dark:text-white text-sm"
              style={{ fontSize: selectedCategory ? '14px' : '16px' }}
            >
              Category
            </span>
            <span
              className={`font-semibold text-sm sm:text-base flex justify-between ${
                selectedCategory
                  ? "text-gray-600 dark:text-gray-300"
                  : "text-gray-400 dark:text-gray-400"
              }`}
            >
              <p className="sm:text-sm md:text-base lg:text-[17px]">
                {selectedCategory || "Select Category"}
              </p>
              {isCategoryOpen ? (
                <FaChevronUp className="text-black dark:text-white" />
              ) : (
                <FaChevronDown className="text-black dark:text-white" />
              )}
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="text-black bg-white dark:bg-[#101010] dark:text-white rounded-xl md:rounded-2xl max-h-72 overflow-y-auto scrollable border-2 border-primary"
          align="start"
          style={{ width: `${categoryTriggerWidth}px` }}
        >
          {categories.map((category, index) => (
            <DropdownMenuItem
              key={index}
              className="cursor-pointer dark:hover:bg-gray-800"
              onClick={() => handleCategorySelect(category)}
            >
              {category}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu
        modal={false}
        open={isPlatformOpen}
        onOpenChange={(open) => setIsPlatformOpen(open)}
      >
        <DropdownMenuTrigger asChild>
          <div
            ref={platformTriggerRef}
            className="w-full lg:w-[50%] px-4 py-3 sm:px-5 sm:py-5 bg-white dark:bg-[#101010] flex flex-col gap-[2px] sm:gap-[5px] cursor-pointer border-2 border-primary border-x-2 sm:border-x-0 border-y-0 sm:border-y-2"
          >
            <span
              className="block font-semibold text-black dark:text-white text-sm"
              style={{ fontSize: selectedPlatform ? '14px' : '16px' }}
            >
              Platform
            </span>
            <span
              className={`font-semibold text-sm sm:text-base flex justify-between ${
                selectedPlatform
                  ? "text-gray-600 dark:text-gray-300"
                  : "text-gray-400 dark:text-gray-400"
              }`}
            >
              <p className="sm:text-sm md:text-base lg:text-[17px]">
                {selectedPlatform || "Choose Platform"}
              </p>
              {isPlatformOpen ? (
                <FaChevronUp className="text-black dark:text-white" />
              ) : (
                <FaChevronDown className="text-black dark:text-white" />
              )}
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="text-black bg-white dark:bg-[#101010] dark:text-white rounded-xl md:rounded-2xl max-h-72 overflow-y-auto scrollable border-2 border-primary"
          align="start"
          style={{ width: `${platformTriggerWidth}px` }}
        >
          {platforms.map((platform, index) => (
            <DropdownMenuItem
              key={index}
              className="cursor-pointer dark:hover:bg-gray-800"
              onClick={() => handlePlatformSelect(platform)}
            >
              {platform}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <button
        onClick={() =>
          setFilters((prev) => ({
            ...prev,
            category: selectedCategory === "Any" ? "" : selectedCategory,
            platform: selectedPlatform === "Any" ? "" : selectedPlatform,
          }))
        }
        className="bg-primary px-6 md:px-8 py-4 sm:py-0 w-full sm:w-auto h-full rounded-b-2xl sm:rounded-e-3xl sm:rounded-none hover:bg-purple-600 transition flex justify-center items-center"
      >
        <p className="text-white text-sm sm:text-base md:text-lg lg:text-xl font-semibold">
          Search
        </p>
      </button>
    </div>
  );
}
