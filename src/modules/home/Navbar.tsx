"use client";

import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/index";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Hamburger from "../Hamburger";
import { useTheme } from "next-themes";
import logoComboDark from "../../../public/logos/purpleLogo_whiteText.svg";
import logoCombo from "../../../public/logos/purpleLogo_blackText.svg";
import logoLightCombo from "../../../public/logos/whiteLogo_blackText.svg";
import { BiMenuAltLeft } from "react-icons/bi";
import {
  IoBookmarkOutline,
  IoMailOpenOutline,
  IoMoonOutline,
  IoNotificationsOutline,
  IoPersonCircleOutline,
  IoSunnyOutline,
} from "react-icons/io5";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ProfileDropdown from "./ProfileDropdown";
import { Button } from "@/components/ui/button";
import { toggleProfileMenu } from "@/store/slice/uiSlice";
import useMediaQuery from "@/hooks/use-media-query";

export default function Navbar() {
  const [logo, setLogo] = useState(logoComboDark);
  const [scrolling, setScrolling] = useState(false);
  const isMobile = useMediaQuery("(max-width: 768px)");

  const dispatch = useDispatch();
  const authentication = useSelector((state: RootState) => state.userToken);
  const { isProfileMenuOpen } = useSelector((state: RootState) => state.ui);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  let notificationCount = 0,
    messagesCount = 0,
    bookMarkCount = 0;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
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

  useEffect(() => {
    if (theme === "dark") {
      setLogo(logoComboDark);
    } else {
      if (isHomePage) {
        if (scrolling) {
          setLogo(logoCombo);
        } else {
          setLogo(logoLightCombo);
        }
      } else {
        setLogo(logoCombo);
      }
    }
  }, [theme, scrolling, isHomePage]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <nav
      className={`w-full px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6 flex justify-between items-center text-[14.08px] z-[200] backdrop-blur-2xl box-border ${
        isHomePage
          ? scrolling
            ? "fixed shadow-sm bg-[rgba(229,229,229,0.46)] dark:bg-[rgba(44,44,44,0.4)]"
            : "fixed bg-transparent"
          : scrolling
          ? "sticky shadow-sm top-0 bg-[rgba(229,229,229,0.75)] dark:bg-[rgba(44,44,44,0.75)]"
          : "sticky top-0 bg-transparent"
      }`}
    >
      <div className="flex gap-2 items-center">
        {authentication.isAuthenticated === true && (
          <div className="md:hidden flex">
            <Hamburger />
          </div>
        )}

        <Link href="/">
          <Image
            src={logo}
            alt="IH Logo"
            quality={100}
            priority
            height={1000}
            width={1000}
            className="object-contain w-[105px] sm:w-[115px] md:w-[120px] lg:w-[155px]"
          />
        </Link>
      </div>

      {authentication.isAuthenticated === false && (
        <div className="md:hidden gap-4 items-center flex">
          <div
            onClick={toggleTheme}
            className="w-fit dark:hover:bg-gray-700 cursor-pointer rounded-full hover:bg-white flex gap-2 items-center !p-2"
          >
            {theme === "dark" ? (
              <IoMoonOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <IoSunnyOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
          </div>
          <Hamburger />
        </div>
      )}

      <div className="hidden md:flex space-x-0 lg:space-x-6 gap-6 xl:gap-20 items-center">
        <span
          className="flex space-x-7 lg:space-x-12 md:text-[13px] lg:text-[14.5px]"
          style={{ letterSpacing: "0.3px" }}
        >
          <Link href="/discover">Discover</Link>
          <Link href="/#how-it-works">How it Works</Link>
          <Link href="/#faq">FAQ</Link>

          {/* <Link href="/job-board">Job Board</Link> */}
        </span>

        {authentication.isAuthenticated === true ? (
          <>
            <span
              className={`flex gap-3 lg:gap-5 dark:text-white ${
                isHomePage
                  ? scrolling
                    ? "text-black"
                    : "text-white"
                  : "text-black"
              }`}
            >
              <Link href={"/notifications"} className="relative inline-block">
                <IoNotificationsOutline className="w-5 h-5 lg:w-6 lg:h-6" />
                {notificationCount > 0 && (
                  <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-0 lg:p-[0.655rem] w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[11px] lg:text-xs">
                    {notificationCount}
                  </Badge>
                )}
              </Link>
              <Link
                href={"/message"}
                className="relative inline-block"
                id="onboarding-messages"
              >
                <IoMailOpenOutline className="w-5 h-5 lg:w-6 lg:h-6" />
                {messagesCount > 0 && (
                  <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-0 lg:p-[0.655rem] w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[11px] lg:text-xs">
                    {messagesCount}
                  </Badge>
                )}
              </Link>
              <Link
                href={"/saved_folder"}
                className="relative inline-block"
                id="onboarding-saved"
              >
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
              open={!isMobile && isProfileMenuOpen}
              onOpenChange={() => dispatch(toggleProfileMenu())}
            >
              <DropdownMenuTrigger asChild>
                <div
                  className="flex p-1 rounded-3xl border-2 dark:border-gray-300"
                  id="onboarding-menu"
                >
                  <BiMenuAltLeft className="w-6 h-6 lg:w-8 lg:h-8 dark:text-white" />
                  <IoPersonCircleOutline className="w-6 h-6 lg:w-8 lg:h-8 text-primary" />
                </div>
              </DropdownMenuTrigger>

              <ProfileDropdown idPrefix="desktop" />
            </DropdownMenu>
          </>
        ) : (
          <div className="flex space-x-2 lg:space-x-4">
            <div
              onClick={toggleTheme}
              className="w-fit dark:hover:bg-gray-700 cursor-pointer rounded-full hover:bg-white flex gap-2 items-center !p-2"
            >
              {theme === "dark" ? (
                <IoMoonOutline className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <IoSunnyOutline className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </div>
            <Button asChild>
              <Link href={"/signup"}>Create an account</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="text-black dark:text-white"
            >
              <Link href="/signin">Login</Link>
            </Button>
          </div>
        )}
      </div>

      {authentication.isAuthenticated === true && (
        <div className="md:hidden flex items-center gap-4">
          <Link
            href={"/message"}
            className="relative inline-block"
            id="onboarding-messages-mobile"
          >
            <IoMailOpenOutline className="text-[1.8rem]" />
            {messagesCount > 0 && (
              <Badge className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-0 lg:p-[0.655rem] w-4 h-4 lg:w-5 lg:h-5 flex items-center justify-center text-[11px] lg:text-xs">
                {messagesCount}
              </Badge>
            )}
          </Link>
          <DropdownMenu
            modal={false}
            open={isMobile && isProfileMenuOpen}
            onOpenChange={() => dispatch(toggleProfileMenu())}
          >
            <DropdownMenuTrigger asChild>
              <IoPersonCircleOutline
                className="text-[2rem] text-primary dark:text-white "
                id="onboarding-menu-mobile"
              />
            </DropdownMenuTrigger>
            <ProfileDropdown idPrefix="mobile" />
          </DropdownMenu>
        </div>
      )}
    </nav>
  );
}
