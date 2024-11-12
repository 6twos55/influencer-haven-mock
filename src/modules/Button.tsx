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
  color,
  borderColor = "#9746FF",
  children,
  onClick,
  href,
  disable = false,
  className,
  ...props
}) => {
  const buttonClass = classNames(
    `px-3 lg:px-6 py-2 justify-center flex gap-2 items-center rounded-lg font-inter font-medium shadow-none transition duration-300`,
    {
      "text-white border-2 text-nowrap block":
        variant === "solid" && !disable,
      "bg-transparent border ":
        variant === "outline" && !disable,
      "bg-[#9746FF] text-white border-none shadow-none font-bold py-3":
        variant === "large" && !disable,
      "bg-transparent w-fit shadow-none px-0 py-0":
        variant === "clear" && !disable,
      "cursor-not-allowed shadow-none opacity-[0.7]": disable,
      "w-full shadow-none": variant === "large",
    },
    className
  );

  const content = (
    <button
      className={buttonClass}
      onClick={onClick}
      disabled={disable}
      style={{
        backgroundColor:
          variant !== "outline" && variant !== "clear"
            ? backgroundColor
            : "transparent",
        color: color,
        borderColor: variant === "outline" ? borderColor : "transparent",
      }}
      {...props}
    >
      {children}
    </button>
  );

  if (href && !disable) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
};

export default Button;
