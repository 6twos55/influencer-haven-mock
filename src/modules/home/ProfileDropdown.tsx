"use client"

import React, { useState } from "react";

import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  IoBookmarkOutline,
  IoLogOutOutline,
  IoPeopleOutline,
  IoPersonCircleOutline,
  IoPersonSharp,
  IoReceiptOutline,
  IoSettingsOutline,
  IoSunnyOutline,
  IoSwapHorizontalOutline,
  IoWalletOutline,
} from "react-icons/io5";

import Link from "next/link";

export default function ProfileDropdown() {
  const [user, setUser] = useState("Customer");

  return (
    <DropdownMenuContent className="w-[220px] sm:w-[278px] md:w-64 dark:bg-[#101010] mr-0 md:mr-4 lg:mr-8 xl:mr-16 rounded-xl bg-white border-gray-400 !px-0 !py-2 overflow-hidden z-[300]">
      <DropdownMenuLabel className="flex gap-2 py-1 px-4 items-center">
        <Avatar className="h-14 w-14">
          <AvatarImage src={"/feedbacklady.png"} />
          <AvatarFallback className="bg-gray-200">
            <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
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
              <IoSwapHorizontalOutline className="w-4 h-4 sm:w-5 sm:h-5" />
              <p className="text-sm sm:text-[15px]">Switch to Influencer</p>
            </Link>
          </DropdownMenuItem>
        )}

        <DropdownMenuItem asChild>
          <Link
            href={"/home/switch"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
          >
            <IoReceiptOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Orders</p>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator className="bg-gray-500 h-[0.5px]" />
      <DropdownMenuGroup className="px-2">
        <DropdownMenuItem asChild>
          <Link
            href={"/home/saved"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
          >
            <IoBookmarkOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Saved</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            href={"/home/payment"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
          >
            <IoWalletOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Bills and Payment</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <span className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2">
            <IoSunnyOutline className="w-4 h-4 sm:w-5 sm:h-5" />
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
            <IoLogOutOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Log out</p>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  );
}
