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
import {
  IoBookmarkOutline,
  IoPeopleOutline,
  IoPersonCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { BsPersonCheck } from "react-icons/bs";
import { MdLocalOffer } from "react-icons/md";
import { LiaWalletSolid } from "react-icons/lia";
import { AiOutlineSun } from "react-icons/ai";
import { TbLogout2 } from "react-icons/tb";
import { Button } from "@/components/ui/button";
import Button from "@/modules/Button";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { BiMenuAltLeft } from "react-icons/bi";
import {
  IoBookmarkOutline,
  IoPeopleOutline,
  IoPersonCircleOutline,
  IoSettingsOutline,
} from "react-icons/io5";
import { BsPersonCheck } from "react-icons/bs";
import { MdLocalOffer } from "react-icons/md";
import { LiaWalletSolid } from "react-icons/lia";
import { AiOutlineSun } from "react-icons/ai";
import { TbLogout2 } from "react-icons/tb";
import { Button } from "@/components/ui/button";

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
                  <div className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300">
                    <BiMenuAltLeft />
                    <p>My Actions</p>
                  </div>
                </DropdownMenuTrigger>

                <DropdownMenuContent className="w-[216px] sm:w-[270px] dark:bg-[#101010] mr-0 md:mr-4 lg:mr-8 xl:mr-16 rounded-xl bg-white border-gray-400 !px-0 !py-2 overflow-hidden z-[300]">
                  {/* User's profile */}
                  <DropdownMenuLabel className="flex gap-2 py-[2px] sm:py-1 px-3 sm:px-4 items-center">
                    <Avatar className="h-12 w-12 sm:h-14 sm:w-14">
                      <AvatarImage src={"/feedbacklady.png"} />
                      <AvatarFallback className="bg-gray-200">
                        <FaUserAlt className="text-lg sm:text-xl text-gray-400" />
                      </AvatarFallback>
                    </Avatar>

                    <span className="flex flex-col">
                      <h6 className="text-sm sm:text-[15px] font-semibold dark:text-white">
                        Joseph Edward
                      </h6>
                      <p className="text-gray-500 dark:text-gray-300 text-xs sm:text-[13px] leading-tight">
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
                        <IoPersonCircleOutline className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">Your Profile</p>
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild>
                      <Link
                        href={"/home/refer"}
                        className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                      >
                        <IoPeopleOutline className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">Refer a Friend</p>
                      </Link>
                    </DropdownMenuItem>

                    {user === "Customer" && (
                      <DropdownMenuItem asChild>
                        <Link
                          href={"/home/switch"}
                          className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                        >
                          <BsPersonCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                          <p className="text-sm sm:text-[15px]">
                            Switch to Influencer
                          </p>
                        </Link>
                      </DropdownMenuItem>
                    )}

                    <DropdownMenuItem asChild>
                      <Link
                        href={"/home/switch"}
                        className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                      >
                        <MdLocalOffer className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">Orders</p>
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
                        <p className="text-sm sm:text-[15px]">Saved</p>
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild>
                      <Link
                        href={"/home/payment"}
                        className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                      >
                        <LiaWalletSolid className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">
                          Bills and Payment
                        </p>
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild>
                      <span className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2">
                        <AiOutlineSun className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">Theme: Light</p>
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
                        <IoSettingsOutline className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">Settings</p>
                      </Link>
                    </DropdownMenuItem>

                    <DropdownMenuItem asChild>
                      <Link
                        href={"/home/logout"}
                        className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
                      >
                        <TbLogout2 className="w-4 h-4 sm:w-5 sm:h-5" />
                        <p className="text-sm sm:text-[15px]">Log out</p>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaServicestack />
              <p>Services</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaCcDiscover />
              <p>Discover</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <FaQuestion />
              <p>How it Works</p>
            </Link>
            <Link
              href="#"
              className="text-[15px] sm:text-base flex gap-2 items-center hover:bg-gray-200 dark:hover:bg-gray-800 hover:rounded-md px-3 py-4 transition-all duration-300"
            >
              <RiLoginBoxLine />
              <p>Login</p>
            </Link>

            <div className="flex gap-2 sm:gap-4 mt-4">
              <Button asChild className="text-[13px] sm:text-base">
                <Link href="/signup">Join as Influencer</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="text-black dark:text-white text-[13px] sm:text-base"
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
