"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Hamburger from "./Hamburger";
import { useTheme } from "next-themes";

import { Raleway } from "next/font/google";
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

import logoComboDark from "../../public/logos/purpleLogo_whiteText.svg";
import logoCombo from "../../public/logos/purpleLogo_blackText.svg";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { theme } = useTheme();
  const [logo, setLogo] = useState(logoComboDark);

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

  const isLandingPage = pathname === "/";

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

        {/* Buttons */}
        <div className="flex space-x-2 lg:space-x-4">
          <Button asChild>
            <Link href="#">Join as Influencer</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="text-black dark:text-white"
          >
            <Link href="/signin">Login</Link>
          </Button>
        </div>
      </div>

      {/* Hamburger menu for smaller screens */}
      <div className="md:hidden">
        <Hamburger />
      </div>
    </nav>
  );
}
