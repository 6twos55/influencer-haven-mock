"use client";

import { useState, useRef, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function InputsAndSearch() {
  const [platform, setPlatform] = useState("");
  const [category, setCategory] = useState("");

  // For storing the width of the dropdown trigger
  const triggerRef = useRef<HTMLDivElement>(null);
  const [triggerWidth, setTriggerWidth] = useState<number>(0);

  // To update the dropdown width based on the trigger width
  useEffect(() => {
    if (triggerRef.current) {
      setTriggerWidth(triggerRef.current.offsetWidth);
    }
  }, []);

  return (
    <div className="w-[90%] sm:w-[80%] md:w-[75%] flex flex-col md:flex-row items-center justify-center gap-0">
      {/* First Input Field */}
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <div
            ref={triggerRef}
            className="w-full px-5 py-3 sm:px-7 sm:py-5 rounded-t-2xl md:rounded-s-2xl md:rounded-none bg-white flex flex-col gap-[2px] cursor-pointer"
          >
            <span className="block font-semibold text-black">Platform</span>
            <span className="block font-semibold text-gray-400 text-sm sm:text-base">
              Choose Platform
            </span>
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          className="bg-white rounded-2xl max-h-72 overflow-y-auto scrollable"
          align="start"
          style={{ width: `${triggerWidth}px` }}
        >
          <DropdownMenuItem className="cursor-pointer">Any</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">Instagram</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">Tiktok</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">Twitter</DropdownMenuItem>
          <DropdownMenuItem className="cursor-pointer">Youtube</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Second Input Field */}
      <div className="w-full py-3 sm:py-5 bg-white border-t md:border-t-0">
        <div className="pl-5 sm:pl-7 flex md:border-l border-black flex-col gap-[2px]">
          <label className="block font-semibold text-black">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full focus:outline-none font-semibold text-sm sm:text-base"
            placeholder="Enter any keyword, niches or categories"
          />
        </div>
      </div>

      {/* Search Button */}
      <button className="bg-primary px-5 py-5 md:py-0 w-full md:w-auto md:h-full rounded-b-2xl md:rounded-e-2xl md:rounded-none hover:bg-purple-600 transition flex justify-center items-center">
        <FiSearch className="text-white text-2xl sm:text-3xl" />
      </button>
    </div>
  );
}
