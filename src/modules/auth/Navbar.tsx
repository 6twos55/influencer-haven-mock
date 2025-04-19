"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import logo from "../../../public/logos/purpleLogo_blackText.svg";
import logoDark from "../../../public/logos/purpleLogo_whiteText.svg";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const pathname = usePathname();

  const handleLoginClick = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("signupStep");
    }
  };

  return (
    <div className="flex justify-between z-[3] backdrop items-center lg:px-12 md:px-6 px-3 pt-4 md:pt-5">
      <Link href="/">
        <Image
          src={logo}
          alt="logo"
          quality={100}
          height={1000}
          width={1000}
          priority
          className="lg:w-[10rem] dark:hidden md:w-[6rem] w-[6rem]"
        />
        <Image
          src={logoDark}
          alt="logo"
          quality={100}
          height={1000}
          width={1000}
          priority
          className="lg:w-[10rem] hidden dark:flex md:w-[6rem] w-[6rem]"
        />
      </Link>

      {pathname === "/forgot_password" || pathname === "/reset-password" ? (
        <>
          <Button asChild variant="outline" onClick={handleLoginClick}>
            <Link href="/signin">Login</Link>
          </Button>
        </>
      ) : (
        <>
          {pathname === "/signup" ? (
            <Button asChild variant="outline" onClick={handleLoginClick}>
              <Link href="/signin">Login</Link>
            </Button>
          ) : (
            <>
              {pathname != "/onboarding" && (
                <Button asChild variant="outline">
                  <Link href="/signup">Signup</Link>
                </Button>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Navbar;
