"use client";

import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import {
  FaCcDiscover,
  FaQuestion,
  FaServicestack,
  FaUserAlt,
} from "react-icons/fa";

import { RxHamburgerMenu } from "react-icons/rx";
import { RiLoginBoxLine } from "react-icons/ri";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BiMenuAltLeft } from "react-icons/bi";
import { Button } from "@/components/ui/button";

import ProfileDropdown from "./home/ProfileDropdown";
import { IoGlobeOutline, IoHammerOutline, IoLogInOutline, IoSpeedometerOutline, IoTelescopeOutline } from "react-icons/io5";

export default function Hamburger() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState("Influencer");

  const pathname = usePathname();
  const isHomePage = pathname === "/home";

  return (
    <Sheet>
      <SheetTrigger className="cursor-pointer" asChild>
        <span className="flex gap-[4px] sm:gap-[6px] items-center text-white">
          <p className="text-xs sm:text-[15px]">MENU</p>
          <div className="border-2 border-white rounded-full h-5 w-5 sm:h-7 sm:w-7 flex items-center justify-center">
            <RxHamburgerMenu className="w-[13px] h-[13px] sm:w-5 sm:h-5" />
          </div>
        </span>
      </SheetTrigger>

      <SheetContent className="bg-white dark:bg-[#121212] border-none px-3 sm:px-4 z-[120] flex flex-col justify-between w-[240px] sm:w-[300px]">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <span className="flex flex-col py-8 sm:py-10 gap-2">
            {isHomePage && (
              <DropdownMenu
                modal={false}
                open={isOpen}
                onOpenChange={(open) => setIsOpen(open)}
              >
                <DropdownMenuTrigger asChild>
                  <div className="text-[15px] sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300">
                    <BiMenuAltLeft />
                    <p>My Actions</p>
                  </div>
                </DropdownMenuTrigger>

                <ProfileDropdown />
              </DropdownMenu>
            )}

            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <IoGlobeOutline className="text-lg" />
              <p>Services</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <IoTelescopeOutline className="text-lg" />
              <p>Discover</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <IoHammerOutline className="text-lg" />
              <p>How it Works</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <IoLogInOutline className="text-lg" />
              <p>Login</p>
            </Link>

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
          </span>
        </SheetHeader>

        <SheetFooter className="space-x-0 text-[15px] sm:text-base">
          <sub>Copyright &copy; 2024 Influencer Haven</sub>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
