"use client";

import React from "react";
import Link from "next/link";
import classNames from "classnames";

interface ButtonProps {
  variant?: "outline" | "solid" | "solidBlack" | "clear";
  backgroundColor?: string;
  color?: string;
  borderColor?: string;
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  disable?: boolean;
}

const Button = ({
  variant = "solid",
  backgroundColor = "#9746FF",
  color = variant === "clear" ? "black" : "white",
  borderColor = "#9746FF",
  children,
  onClick,
  href,
  disable,
}: ButtonProps) => {
  const buttonClass = classNames(
    `px-4 py-2 justify-center flex gap-2 item-center rounded-lg font-inter px-6 py-2 font-medium shadow-2xl transition duration-300`,
    {
      "bg-blue-500 text-white border-2 border-blue-500":
        variant === "solid" && !disable,
      "bg-transparent text-blue-500 border-2 border-blue-500":
        variant === "outline" && !disable,
      "bg-black text-white border-none w-full font-bold py-3":
        variant === "solidBlack" && !disable,
      "bg-transparent w-fit text-neutral-950 shadow-none px-0 py-0":
        variant === "clear" && !disable,
      "cursor-not-allowed opacity-70": disable,
    }
  );

  const content = (
    <div
      className={`flex items-center justify-center ${
        variant === "solidBlack" && "w-full"
      }`}
    >
      <button
        disabled={disable}
        className={buttonClass}
        style={{
          backgroundColor: disable
            ? "#d3d3d3"
            : variant === "solid"
            ? backgroundColor
            : variant === "solidBlack"
            ? "#000"
            : "transparent",
          color: disable
            ? "#7a7a7a"
            : variant === "clear"
            ? color
            : variant === "solid" || variant === "solidBlack"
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
      <Link href={href} passHref>
        {content}
      </Link>
    );
  }

  return content;
};

export default Button;
