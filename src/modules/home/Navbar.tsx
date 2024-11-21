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
  IoNotificationsOutline,
  IoPeopleOutline,
  IoPersonCircleOutline,
} from "react-icons/io5";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { Badge } from "@/components/ui/badge";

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
import { FaUserAlt } from "react-icons/fa";
import { BsPersonCheck } from "react-icons/bs";
import { LiaWalletSolid } from "react-icons/lia";
import { AiOutlineSun } from "react-icons/ai";
import { IoSettingsOutline } from "react-icons/io5";
import { TbLogout2 } from "react-icons/tb";
import { MdLocalOffer } from "react-icons/md";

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
  const [user, setUser] = useState("Influencer");

  return (
    <nav
      className={`w-full px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6 flex justify-between items-center text-[14.08px] z-[100] transition-all duration-300 ${
        isHomePage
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

        {/* Messages and bookmarks(likes) */}
        <span
          className={`flex gap-3 lg:gap-5 dark:text-white ${
            scrolling ? "text-black" : "text-white"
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
          <Link href={"/home/cart"} className="relative inline-block">
            <HiOutlineShoppingBag className="w-5 h-5 lg:w-6 lg:h-6" />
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

        {/* User actions dropdown */}
        <DropdownMenu
          modal={false}
          open={isOpen}
          onOpenChange={(open) => setIsOpen(open)}
        >
          <DropdownMenuTrigger asChild>
            {/* CONTINUE HERE */}
            <div
              className={`flex p-1 rounded-3xl border-2 dark:border-gray-300 ${
                scrolling
                  ? "text-black border-black"
                  : "text-white border-gray-300"
              }`}
            >
              <BiMenuAltLeft className="w-6 h-6 lg:w-8 lg:h-8 dark:text-white" />
              <IoPersonCircleOutline
                className={`w-6 h-6 lg:w-8 lg:h-8 dark:text-[#DA96FF] ${
                  scrolling ? "text-primary" : "text-[#DA96FF]"
                }`}
              />
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent className="w-64 dark:bg-[#101010] mr-4 lg:mr-8 xl:mr-16 rounded-xl bg-white border-gray-400 !px-0 !py-2 overflow-hidden z-[300]">
            {/* User's profile */}
            <DropdownMenuLabel className="flex gap-2 py-1 px-4 items-center">
              <Avatar className="h-14 w-14">
                <AvatarImage src={"/feedbacklady.png"} />
                <AvatarFallback className="bg-gray-200">
                  <FaUserAlt className="text-lg sm:text-xl text-gray-400" />
                </AvatarFallback>
              </Avatar>

              <span className="flex flex-col">
                <h6 className="text-[15px] font-semibold dark:text-white">
                  Joseph Edward
                </h6>
                <p className="text-gray-500 dark:text-gray-300 text-[13px] leading-tight">
                  {user}
                </p>
              </span>
            </DropdownMenuLabel>

            <DropdownMenuSeparator className="bg-gray-500" />

            <DropdownMenuGroup className="px-2">
              <DropdownMenuItem asChild>
                <Link
                  href={"/home/profile"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <IoPersonCircleOutline className="w-5 h-5" />
                  <p className="text-[15px]">Your Profile</p>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href={"/home/refer"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <IoPeopleOutline className="w-5 h-5" />
                  <p className="text-[15px]">Refer a Friend</p>
                </Link>
              </DropdownMenuItem>

              {user === "Customer" && (
                <DropdownMenuItem asChild>
                  <Link
                    href={"/home/switch"}
                    className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                  >
                    <BsPersonCheck className="w-5 h-5" />
                    <p className="text-[15px]">Switch to Influencer</p>
                  </Link>
                </DropdownMenuItem>
              )}

              <DropdownMenuItem asChild>
                <Link
                  href={"/home/switch"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <MdLocalOffer className="w-5 h-5" />
                  <p className="text-[15px]">Orders</p>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-gray-500" />

            <DropdownMenuGroup className="px-2">
              <DropdownMenuItem asChild>
                <Link
                  href={"/home/saved"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <IoBookmarkOutline className="w-6 h-5" />
                  <p className="text-[15px]">Saved</p>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href={"/home/payment"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <LiaWalletSolid className="w-5 h-5" />
                  <p className="text-[15px]">Bills and Payment</p>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <span className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2">
                  <AiOutlineSun className="w-5 h-5" />
                  <p className="text-[15px]">Theme: Light</p>
                </span>
              </DropdownMenuItem>
            </DropdownMenuGroup>

            <DropdownMenuSeparator className="bg-gray-500" />

            <DropdownMenuGroup className="px-2">
              <DropdownMenuItem asChild>
                <Link
                  href={"/home/settings"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <IoSettingsOutline className="w-5 h-5" />
                  <p className="text-[15px]">Settings</p>
                </Link>
              </DropdownMenuItem>

              <DropdownMenuItem asChild>
                <Link
                  href={"/home/logout"}
                  className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                >
                  <TbLogout2 className="w-5 h-5" />
                  <p className="text-[15px]">Log out</p>
                </Link>
              </DropdownMenuItem>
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
