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
  error?: string | number;
  disableSelectItem?: (value: string) => boolean;
  value?: string | number;
  disabled?: boolean;
}

const DynamicDropdown = ({
  options = [],
  placeholder = "Select an option",
  onChange,
  error,
  disableSelectItem,
  value,
  disabled = false,
}: DynamicDropdownProps) => {
  const [selectedValue, setSelectedValue] = useState<string | undefined>(
    value !== undefined ? String(value) : undefined
  );

  useEffect(() => {
    setSelectedValue(value !== undefined ? String(value) : undefined);
  }, [value]);

  const handleValueChange = (value: string) => {
    if (!disabled) {
      setSelectedValue(value);
      if (onChange) {
        onChange(value);
      }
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
    <Select
      onValueChange={handleValueChange}
      value={selectedValue}
      disabled={disabled}
    >
      <SelectTrigger
        className={`px-5 ${
          error ? `border-red-500 border ${shake ? "animate-shake" : ""}` : ""
        } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
        tabIndex={disabled ? -1 : undefined}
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
