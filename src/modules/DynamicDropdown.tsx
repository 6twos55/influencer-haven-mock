"use client";

import { useRef, useState, useEffect } from "react";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

interface DropdownProps {
  placeholder: string;
  options: string[];
  onSelect: (selected: string) => void;
}

const DynamicDropdown = ({ placeholder, options, onSelect }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleSelect = (option: string) => {
    setSelectedOption(option);
    onSelect(option);
    setIsOpen(false);
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <div className="rounded-lg cursor-pointer bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]">
          <div className="text-[#888] text-sm sm:text-base flex justify-between items-center">
            <span className="text-[14px]">{selectedOption || placeholder}</span>
            {isOpen ? <FaChevronUp /> : <FaChevronDown />}
          </div>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="text-black max-w-full bg-white z-[400] rounded-xl max-h-72 overflow-y-auto"
        align="start"
        sideOffset={5}
      >
        {options.map((option) => (
          <DropdownMenuItem
            key={option}
            onSelect={() => handleSelect(option)}
            className="cursor-pointer hover:bg-gray-100"
          >
            {option}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DynamicDropdown;
