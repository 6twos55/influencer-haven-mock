"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/logos/purpleLogo_blackText.svg";
import logoDark from "../../../public/logos/purpleLogo_whiteText.svg";
import Button from "../Button";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <div className="flex justify-between z-[3] backdrop:items-center lg:px-12 md:px-6 px-3 pt-4 md:pt-5">
      <Link href="/">
        <Image
          src={logo}
          alt="logo"
          className="lg:w-[10rem] dark:hidden md:w-[6rem] w-[6rem]"
        />
        <Image
          src={logoDark}
          alt="logo"
          className="lg:w-[10rem] hidden dark:flex md:w-[6rem] w-[6rem]"
        />
      </Link>

      {pathname === "/signup" ? (
        <Button href="/signin" variant="outline">
          Login
        </Button>
      ) : (
        <Button href="/signup" variant="outline">
          Signup
        </Button>
      )}
    </div>
  );
};

export default Navbar;
