"use client";


import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription
} from "@/components/ui/sheet";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FiMenu } from "react-icons/fi";
import {
  PiBell,
  PiMagnifyingGlass,
  PiInfo,
  PiBriefcase,
  PiUsers,
} from "react-icons/pi";
import { RiQuestionLine } from "react-icons/ri";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IoPersonSharp } from "react-icons/io5";

export default function Hamburger() {

  const authentication = useSelector((state: RootState) => state.userToken);
  const userData = useSelector((state: RootState) => state.auth);

  const showNavLink = authentication.isAuthenticated === true;

  const navItems = [
    // {
    //   href: "/notifications",
    //   icon: PiBell,
    //   label: "Notifications",
    //   show: showNavLink,
    // },
    { href: "/discover", icon: PiMagnifyingGlass, label: "Discover" },
    { href: "/influencers", icon: PiUsers, label: "Influencers" },
    { href: "/#how-it-works", icon: PiInfo, label: "How it Works" },
    { href: "/#faq", icon: RiQuestionLine, label: "FAQs" },
    // { href: "/job-board", icon: PiBriefcase, label: "Job Board" },
  ];
  // ].filter((item) => item.show !== false);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <div
          className="p-2 rounded-full bg-[#d1aeffad] cursor-pointer"
        >
          <FiMenu className="w-[1rem] h-[1rem]" />
        </div>
      </SheetTrigger>

      <SheetContent className="bg-white dark:bg-[#121212] border-none px-3 sm:px-4 z-[210] flex flex-col justify-between w-[240px] sm:w-[300px]">
        <SheetHeader>
          <SheetTitle />
          <SheetDescription />
          
          <div className="flex flex-col py-8 sm:py-10 gap-2">
            {navItems.map(({ href, icon: Icon, label }, index) => (
              <Link
                key={index}
                href={href}
                className="text-[15px] capitalize sm:text-base flex gap-3 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-2 transition-all duration-300"
                onClick={() => {}}
              >
                <Icon className="text-lg" />
                <p>{label}</p>
              </Link>
            ))}
          </div>
        </SheetHeader>

        <SheetFooter className="mb-5">
          {authentication.isAuthenticated ? (
            <>
              <hr />
              <Link
                href={"/profile"}
                className="flex pt-[1rem] items-start gap-3"
                onClick={() => {}}
              >
                <Avatar className="h-12 w-12">
                  <AvatarImage src={userData.avatar} className="object-cover" />
                  <AvatarFallback className="bg-gray-200">
                    <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col w-full items-start">
                  <span className="font-medium w-full text-left line-clamp-1">
                    {userData.profile.firstname} {userData.profile.lastname}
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
