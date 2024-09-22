"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import whiteTextLogo from "../../public/logos/Logo Files-20.png";
import Button from "@/modules/Button";

export default function Navbar() {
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
      className={`w-full px-16 py-6 flex justify-between items-center text-[14.08px] z-50 transition-all duration-300 ${
        isLandingPage
          ? scrolling
            ? "fixed bg-[rgba(42,40,41,0.75)] shadow-md shadow-black/10 backdrop-blur-[20px]"
            : "fixed bg-transparent"
          : "sticky inset-0 bg-black"
      }`}
    >
      {/* App logo */}
      <Link href="/">
        <Image
          src={whiteTextLogo}
          alt="IH Logo"
          width={120}
          quality={100}
          className="object-contain"
        />
      </Link>

      {/* Navigation and buttons on the right */}
      <div className="flex space-x-6 gap-6 items-center">
        {/* Nav links */}
        <span
          className="flex space-x-12 text-white"
          style={{ letterSpacing: "0.3px" }}
        >
          <Link href="#">Services</Link>
          <Link href="#">Discover</Link>
          <Link href="#">How it Works</Link>
          <Link href="#">Login</Link>
        </span>

        {/* Buttons */}
        <div className="flex space-x-4">
          <Button href="#">Join as Influencer</Button>
          <Button href="#" variant="outline">
            Sign up
          </Button>
        </div>
      </div>
    </nav>
  );
}
