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
          <div className="text-sm capitalize sm:text-base flex justify-between items-center">
            {selectedOption ? (
              <span>{selectedOption}</span>
            ) : (
              <span className="text-[#888]">{placeholder}</span>
            )}
            {isOpen ? <FaChevronUp /> : <FaChevronDown />}
          </div>
        </div>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="dark:bg-black w-full max-w-full border border-[#BCBCBC] dark:border-[#888] bg-white z-[400] rounded-lg"
        align="start"
        sideOffset={5}
      >
        {options.map((option) => (
          <DropdownMenuItem
            key={option}
            onSelect={() => handleSelect(option)}
            className="cursor-pointer capitalize w-full hover:bg-gray-100 pr-[3rem] dark:hover:bg-neutral-900"
          >
            {option}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default DynamicDropdown;
