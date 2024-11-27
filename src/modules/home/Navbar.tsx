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
import { BiMenuAltLeft } from "react-icons/bi";
import {
  IoBookmarkOutline,
  IoMailOpenOutline,
  IoNotificationsOutline,
  IoPersonCircleOutline,
} from "react-icons/io5";
import { Badge } from "@/components/ui/badge";

import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ProfileDropdown from "./ProfileDropdown";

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

  const isHomePage = pathname === "/home";

  return (
    <nav
      className={`w-full px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6 flex justify-between items-center text-[14.08px] z-[100] ${
        scrolling
          ? "fixed bg-[rgba(229,229,229,0.75)] dark:bg-transparent shadow-md shadow-black/10 backdrop-blur-[20px]"
          : "fixed bg-transparent"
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
      <div className="hidden md:flex space-x-0 lg:space-x-6 gap-6 xl:gap-20 items-center">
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

        <span
          className={`flex gap-3 lg:gap-5 dark:text-white ${
            isHomePage
              ? scrolling
                ? "text-black"
                : "text-white"
              : "text-black"
          }`}
        >
          <Link href={"/home/notifications"} className="relative inline-block">
            <IoNotificationsOutline className="w-5 h-5 lg:w-6 lg:h-6" />
            {notificationCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-0 lg:p-[0.655rem] w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[11px] lg:text-xs">
                {notificationCount}
              </Badge>
            )}
          </Link>
          <Link href={"/home/messages"} className="relative inline-block">
            <IoMailOpenOutline className="w-5 h-5 lg:w-6 lg:h-6" />
            {shopCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-0 lg:p-[0.655rem] w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[11px] lg:text-xs">
                {shopCount}
              </Badge>
            )}
          </Link>
          <Link href={"/home/bookmarks"} className="relative inline-block">
            <IoBookmarkOutline className="w-5 h-5 lg:w-6 lg:h-6" />
            {bookMarkCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-0 lg:p-[0.655rem] w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[11px] lg:text-xs">
                {bookMarkCount}
              </Badge>
            )}
          </Link>
        </span>

        <DropdownMenu
          modal={false}
          open={isOpen}
          onOpenChange={(open) => setIsOpen(open)}
        >
          <DropdownMenuTrigger asChild>
            <div
              className={`flex p-1 rounded-3xl border-2 dark:border-gray-300 ${
                isHomePage
                  ? scrolling
                    ? "text-black border-black"
                    : "text-white border-gray-300"
                  : "text-black border-black"
              }`}
            >
              <BiMenuAltLeft className="w-6 h-6 lg:w-8 lg:h-8 dark:text-white" />
              <IoPersonCircleOutline
                className={`w-6 h-6 lg:w-8 lg:h-8 dark:text-[#DA96FF] ${
                  isHomePage
                    ? scrolling
                      ? "text-primary"
                      : "text-[#DA96FF]"
                    : "text-primary"
                }`}
              />
            </div>
          </DropdownMenuTrigger>

          <ProfileDropdown />
        </DropdownMenu>
      </div>

      {/* Hamburger menu for smaller screens */}
      <div className="md:hidden">
        <Hamburger />
      </div>
    </nav>
  );
}
