"use client";

import React, { useState, useEffect } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PiSealWarningDuotone } from "react-icons/pi";

interface DynamicDropdownProps {
  options: { value: string; label: string }[];
  placeholder?: string;
  onChange?: (value: string) => void;
  error?: string;
  disableSelectItem?: (value: string) => boolean;
}

const DynamicDropdown = ({
  options = [],
  placeholder = "Select an option",
  onChange,
  error,
  disableSelectItem,
}: DynamicDropdownProps) => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(
    undefined
  );

  const handleValueChange = (value: string) => {
    setSelectedValue(value);
    if (onChange) {
      onChange(value);
    }
  };

  const [shake, setShake] = useState(false);

  useEffect(() => {
    if (error) {
      setShake(true);
      const timeout = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [error]);

  return (
    <Select onValueChange={handleValueChange} value={selectedValue}>
      <SelectTrigger
        className={`px-5 ${
          error && `border-red-500 border ${shake ? "animate-shake" : ""}`
        }`}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {options && options.length > 0 ? (
          options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              disabled={
                disableSelectItem ? disableSelectItem(option.value) : false
              }
            >
              {option.label}
            </SelectItem>
          ))
        ) : (
          <p>No options available</p>
        )}
      </SelectContent>
      {error && (
        <div className="text-[#f24f3af1] w-full text-[13px] bg-[#fa8c8c28] p-1 px-2 rounded-md flex items-center gap-2">
          <PiSealWarningDuotone /> {error}
        </div>
      )}
    </Select>
  );
};

export default DynamicDropdown;
