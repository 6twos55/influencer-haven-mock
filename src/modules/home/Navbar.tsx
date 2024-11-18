"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Hamburger from "../Hamburger";
import { useTheme } from "next-themes";

import { Raleway } from "next/font/google";
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

import logoComboDark from "../../../public/logos/purpleLogo_whiteText.svg";
import logoCombo from "../../../public/logos/purpleLogo_blackText.svg";
import Button from "@/modules/Button";
import { BiMenuAltLeft } from "react-icons/bi";
import { IoNotificationsOutline, IoPersonCircleOutline } from "react-icons/io5";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { CiBookmark } from "react-icons/ci";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuShortcut,
  DropdownMenuSubContent,
  DropdownMenuTrigger,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { theme } = useTheme();
  const [logo, setLogo] = useState(logoComboDark);
  const [isOpen, setIsOpen] = useState(false);

  let notificationCount = 0,
    shopCount = 4,
    bookMarkCount = 0;

  useEffect(() => {
    if (theme !== "dark") {
      setLogo(logoCombo);
    } else {
      setLogo(logoComboDark);
    }
  }, [setLogo, theme]);

  const pathname = usePathname();
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolling(true);
      } else {
        setScrolling(false);
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isLandingPage = pathname === "/home";

  return (
    <nav
      className={`w-full px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6 flex justify-between items-center text-[14.08px] z-[100] transition-all duration-300 ${
        isLandingPage
          ? scrolling
            ? "fixed bg-[rgba(229,229,229,0.75)] dark:bg-transparent shadow-md shadow-black/10 backdrop-blur-[20px]"
            : "fixed bg-transparent"
          : "sticky inset-0 bg-transparent"
      }
        ${raleway.className}
      `}
    >
      {/* App logo */}
      <Link href="/">
        <Image
          src={logo}
          alt="IH Logo"
          quality={100}
          className="object-contain w-[105px] sm:w-[115px] md:w-[120px] lg:w-[155px]"
        />
      </Link>

      {/* Navigation and buttons on the right */}
      <div className="hidden md:flex space-x-0 lg:space-x-6 gap-4 lg:gap-6 xl:gap-20 items-center">
        {/* Nav links */}
        <span
          className="flex space-x-7 lg:space-x-12 md:text-[13px] lg:text-[14.5px]"
          style={{ letterSpacing: "0.3px" }}
        >
          <Link href="#">Services</Link>
          <Link href="#">Discover</Link>
          <Link href="#">How it Works</Link>
          <Link href="#">Job Board</Link>
        </span>

        {/* Messages and bookmarks(likes) */}
        <span className="flex gap-5 text-white">
          <Link href={""} className="relative inline-block">
            <IoNotificationsOutline className="w-6 h-6" />
            {notificationCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {notificationCount}
              </Badge>
            )}
          </Link>
          <Link href={""} className="relative inline-block">
            <HiOutlineShoppingBag className="w-6 h-6" />
            {shopCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {shopCount}
              </Badge>
            )}
          </Link>
          <Link href={""} className="relative inline-block">
            <CiBookmark className="w-6 h-6" />
            {bookMarkCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {bookMarkCount}
              </Badge>
            )}
          </Link>
        </span>

        {/* User info */}
        <DropdownMenu
          modal={false}
          open={isOpen}
          onOpenChange={(open) => setIsOpen(open)}
        >
          <DropdownMenuTrigger asChild>
            <div className="flex p-1 rounded-3xl border border-gray-300">
              <BiMenuAltLeft className="w-8 h-8 text-white" />
              <IoPersonCircleOutline className="w-8 h-8 text-[#DA96FF]" />
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56 dark:bg-[#101010] mr-4 lg:mr-8 xl:mr-16 rounded-xl bg-white border-gray-400 !px-0 overflow-hidden z-[300]">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-gray-500" />
            <DropdownMenuGroup className="px-2">
              <DropdownMenuItem className="dark:hover:bg-gray-700">Profile</DropdownMenuItem>
              <DropdownMenuItem className="dark:hover:bg-gray-700">Billing</DropdownMenuItem>
              <DropdownMenuItem className="dark:hover:bg-gray-700">Settings</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="bg-gray-500" />
            <DropdownMenuGroup className="px-2">
              <DropdownMenuItem className="dark:hover:bg-gray-700">Team</DropdownMenuItem>
              <DropdownMenuItem className="dark:hover:bg-gray-700">Billing</DropdownMenuItem>
              <DropdownMenuItem className="dark:hover:bg-gray-700">Settings</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator className="bg-gray-500" />
            <DropdownMenuGroup className="px-2">
              <DropdownMenuItem className="dark:hover:bg-gray-700">Settings</DropdownMenuItem>
              <DropdownMenuItem className="dark:hover:bg-gray-700">Log out</DropdownMenuItem>  
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Hamburger menu for smaller screens */}
      <div className="md:hidden">
        <Hamburger />
      </div>
    </nav>
  );
}
