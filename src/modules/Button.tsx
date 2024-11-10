"use client";

import React from "react";
import Link from "next/link";
import classNames from "classnames";

interface ButtonProps {
  variant?: "outline" | "solid" | "large" | "clear";
  backgroundColor?: string;
  color?: string;
  borderColor?: string;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disable?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = "solid",
  backgroundColor = "#9746FF",
  color = variant === "clear" ? "black" : "white",
  borderColor = "#9746FF",
  children,
  onClick,
  href,
  disable = false,
  className,
  ...props
}) => {
  const buttonClass = classNames(
    `px-3 lg:px-6 py-2 justify-center flex gap-2 item-center rounded-lg font-inter font-medium shadow-2xl transition duration-300`,
    {
      "text-white border-2 border-blue-500 text-nowrap block": variant === "solid" && !disable,
      "bg-transparent text-blue-500 border border-blue-500":
        variant === "outline" && !disable,
      "bg-[#9746FF] text-white border-none w-full shadow-none font-bold py-3":
        variant === "large" && !disable,
      "bg-transparent w-fit text-neutral-950 shadow-none px-0 py-0":
        variant === "clear" && !disable,
      "cursor-not-allowed opacity-70": disable,
    }
  );

  const content = (
    <div className={`flex items-center ${variant === "large" ? "w-full" : ""}`}>
      <button
        disabled={disable}
        className={`${buttonClass} ${className}`}
        {...props}
        style={{
          backgroundColor: disable
            ? "#d3d3d3"
            : variant === "solid"
            ? backgroundColor
            : variant === "large"
            ? "#9746FF"
            : "transparent",
          color: disable
            ? "#7a7a7a"
            : variant === "clear"
            ? color
            : variant === "solid" || variant === "large" || variant === "outline"
            ? color
            : backgroundColor,
          borderColor: disable
            ? "#d3d3d3"
            : variant === "outline"
            ? borderColor
            : "transparent",
        }}
        onClick={onClick}
      >
        {children}
      </button>
    </div>
  );

  if (href && !disable) {
    return (
      <Link href={href} passHref className="w-full">
        <div className={variant === "large" ? "w-full" : ""}>
          {content}
        </div>
      </Link>
    );
  }

  return content;
};

export default Button;
