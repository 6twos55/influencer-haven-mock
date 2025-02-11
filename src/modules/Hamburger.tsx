"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import Image from "next/image";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FiMenu } from "react-icons/fi";
import {
  PiBell,
  PiGlobe,
  PiMagnifyingGlass,
  PiInfo,
  PiBriefcase,
} from "react-icons/pi";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IoPersonSharp } from "react-icons/io5";

export default function Hamburger() {
  const authentication = useSelector((state: RootState) => state.userToken);
  const userData = useSelector((state: RootState) => state.auth);

  const showNavLink = authentication.isAuthenticated === true;

  const navItems = [
    {
      href: "/notifications",
      icon: PiBell,
      label: "Notifications",
      show: showNavLink,
    },
    {
      href: "/services",
      icon: PiGlobe,
      label: "Services",
    },
    {
      href: "/discover",
      icon: PiMagnifyingGlass,
      label: "Discover",
    },
    {
      href: "/how-it-works",
      icon: PiInfo,
      label: "How it Works",
    },
    {
      href: "/job-board",
      icon: PiBriefcase,
      label: "Job Board",
    },
  ].filter((item) => item.show !== false);

  return (
    <Sheet>
      <SheetTrigger className="cursor-pointer" asChild>
        <div className="p-2 rounded-full bg-[#d1aeffad]">
          <FiMenu className="w-[1rem] h-[1rem]" />
        </div>
      </SheetTrigger>

      <SheetContent className="bg-white dark:bg-[#121212] border-none px-3 sm:px-4 z-[120] flex flex-col justify-between w-[240px] sm:w-[300px]">
        <SheetHeader>
          <div className="flex flex-col py-8 sm:py-10 gap-2">
            {navItems.map(({ href, icon: Icon, label }, index) => (
              <Link
                key={index}
                href={href}
                className="text-[15px] capitalize sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-2 transition-all duration-300"
              >
                <Icon className="text-lg" />
                <p>{label}</p>
              </Link>
            ))}
          </div>
        </SheetHeader>

        <SheetFooter className="mb-5">
          {authentication.isAuthenticated === true ? (
            <>
              <hr />

              <Link
                href={"/profile"}
                className="flex pt-[1rem] items-start gap-3"
              >
                <Avatar className="h-12 w-12">
                  <AvatarImage src={userData.avatar} className="object-cover" />
                  <AvatarFallback className="bg-gray-200">
                    <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
                  </AvatarFallback>
                </Avatar>

                <div className="flex flex-col w-full items-start">
                  <span className="font-medium w-full text-left line-clamp-1">
                    {userData.profile.lastname} {userData.profile.firstname}
                  </span>
                  <span className="font-light text-left text-[12px] line-clamp-1">
                    {userData.email.replace(/(.{10}).+@(.+)/, "$1****@$2")}
                  </span>
                </div>
              </Link>
            </>
          ) : (
            <div className="flex gap-3 flex-col">
              <Button asChild>
                <Link href="/signup">Create an account</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/signin">Login</Link>
              </Button>
            </div>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
