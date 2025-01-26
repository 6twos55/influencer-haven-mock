"use client";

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
  PiSignIn,
} from "react-icons/pi";

export default function Hamburger() {
  const navItems = [
    {
      href: "/notifications",
      icon: PiBell,
      label: "Notifications",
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
    {
      href: "/signin",
      icon: PiSignIn,
      label: "Login",
    },
  ];

  return (
    <Sheet>
      <SheetTrigger className="cursor-pointer" asChild>
        <div className="p-2 rounded-full bg-[#d1aeffad]">
          <FiMenu className="w-[1rem] h-[1rem] " />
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

            <div className="flex gap-2 sm:gap-3 mt-4">
              <Button asChild className="text-[13px] sm:text-base">
                <Link href="/signup">Join as Influencer</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="text-black dark:text-white text-[13px] sm:text-base px-3 sm:px-5"
              >
                <Link href="/signup">Sign up</Link>
              </Button>
            </div>
          </div>
        </SheetHeader>

        <SheetFooter className="space-x-0 text-[15px] sm:text-base">
          <sub>Copyright &copy; 2024 Influencer Haven</sub>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
