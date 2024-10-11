"use client";

import React, { useState } from "react";
import { PiEyeSlash, PiEye } from "react-icons/pi";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  placeholder?: string;
}

const Input = ({ type = "text", placeholder, ...props }: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div
      className={`flex gap-2 items-center rounded-lg w-full border border-[#BCBCBC] ${
        type === "password" ? "p-1 md:p-2 " : "md:p-4 p-3"
      } `}
    >
      <input
        type={type === "password" && showPassword ? "text" : type}
        placeholder={placeholder}
        {...props}
        className={`flex-1 border-0 outline-none text-[16px] appearance-none ${
          type === "password" ? "pl-2 " : undefined
        }`}
      />
      {type === "password" && (
        <span
          onClick={togglePasswordVisibility}
          className=" cursor-pointer p-3 hover:bg-[#f5f5f5] rounded-lg"
        >
          {showPassword ? <PiEyeSlash /> : <PiEye />}
        </span>
      )}
    </div>
  );
};

export default Input;
