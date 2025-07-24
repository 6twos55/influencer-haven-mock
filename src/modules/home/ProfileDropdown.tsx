"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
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
  IoMoonOutline,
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
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { clearState } from "@/store/slice/authSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import { clearToken } from "@/store/slice/userTokenSlice";
import { clearFolders } from "@/store/slice/folderSlice";
import ConfirmPopUp from "../ConfirmPopUp";
import apiRequest from "../../../utils/apiRequest";

import { useToast } from "@/hooks/use-toast";

export default function ProfileDropdown({ idPrefix }: { idPrefix: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userData = useSelector((state: RootState) => state.auth) || null;
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      setTheme(storedTheme);
    } else {
      setTheme("system");
    }
  }, [setTheme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const handleLogout = () => {
    Object.keys(Cookies.get()).forEach((cookieName) => {
      Cookies.remove(cookieName);
    });
    dispatch(clearState());
    dispatch(clearToken());
    dispatch(clearFolders());
    router.push("/signin");
  };

  const handleSwitch = async () => {
    setLoading(true);
    const newUseCase =
      userData.accountType === "influencing" ? "searching" : "influencing";
    const response = await apiRequest("PATCH", "/setup", {
      useCase: newUseCase,
    });
    if (response.success) {
      if (newUseCase === "influencing") {
        const userDataResponse = await apiRequest("GET", "/user");
        if (userDataResponse.success) {
          const userData = userDataResponse.data;
          const hasSocialMedia =
            userData.socialMedia.instagram ||
            userData.socialMedia.tiktok ||
            userData.socialMedia.twitter ||
            userData.socialMedia.youtube;

          if (!userData.isProfileComplete.influencerSet && !hasSocialMedia) {
            router.replace("/onboarding?influencerOnboarding=true");
          } else {
            window.location.reload();
          }
        } else {
          window.location.reload(); // Fallback if user data fetch fails
        }
      } else {
        window.location.reload();
      }
    } else {
      toast({
        title: "Error",
        description: response.message || "Failed to switch role",
        variant: "destructive",
      });
    }
    setLoading(false);
  };

  if (!mounted) {
    return null;
  }

  return (
    <DropdownMenuContent
      className="w-[220px] sm:w-[278px] md:w-64 dark:bg-[#101010] rounded-xl bg-white border-gray-400 !px-0 !py-2 overflow-hidden"
      align="end"
      sideOffset={8}
      style={{
        zIndex: 1000,
        position: "relative",
      }}
    >
      <DropdownMenuLabel className="flex gap-2 py-1 px-4 items-center">
        <Avatar className="h-14 w-14">
          <AvatarImage src={userData.avatar} className="object-cover" />
          <AvatarFallback className="bg-gray-200">
            <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
          </AvatarFallback>
        </Avatar>

        <span className="flex flex-col gap-0.5 md:gap-1">
          <h6 className="text-sm sm:text-[15px] font-semibold dark:text-white">
            {userData.profile.firstname} {userData.profile.lastname}
          </h6>
          <p className="text-gray-500 bg-gray-300 dark:bg-gray-800 font-light px-1.5 py-0.5 rounded-full w-fit dark:text-gray-300 text-xs sm:text-[13px] leading-tight">
            {userData.accountType === "influencing"
              ? "Influencer"
              : "Brand Rep"}
          </p>
        </span>
      </DropdownMenuLabel>

      <DropdownMenuSeparator className="bg-gray-500" />

      <DropdownMenuGroup className="px-2">
        <DropdownMenuItem asChild>
          <Link
            href={"/profile"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
            id={`onboarding-profile-${idPrefix}`}
          >
            <IoPersonCircleOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Your Profile</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            href={"/refer"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
          >
            <IoPeopleOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Refer And Earn</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2 cursor-pointer"
          onClick={(e) => e.preventDefault()}
        >
          <ConfirmPopUp
            handleConfirm={handleSwitch}
            title="Switch Role"
            description={`Are you sure you want to switch to ${ 
              userData.accountType === "influencing"
                ? "Brand Rep"
                : "Influencer"
            }?`}
            triggerText={
              <div className="flex gap-2 items-center w-full text-black dark:text-white">
                <IoSwapHorizontalOutline className="w-4 h-4 sm:w-5 sm:h-5" />
                <p className="text-sm sm:text-[15px]">
                  {userData.accountType === "influencing"
                    ? "Switch to Brand Rep"
                    : "Switch to Influencer"}
                </p>
              </div>
            }
            loading={loading}
          />
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            href={"/orders"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
            id={`onboarding-orders-${idPrefix}`}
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
            href={"/saved_folder"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
            id={`onboarding-saved-${idPrefix}`}
          >
            <IoBookmarkOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Saved</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            href={"/payment"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
            id={`onboarding-payment-${idPrefix}`}
          >
            <IoWalletOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Bills and Payment</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <div
            onClick={toggleTheme}
            className="w-full dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
          >
            {theme === "dark" ? (
              <IoMoonOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            ) : (
              <IoSunnyOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            )}
            <p className="text-sm sm:text-[15px]">
              Theme: {theme === "dark" ? "Dark" : "Light"}
            </p>
          </div>
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator className="bg-gray-500" />

      <DropdownMenuGroup className="px-2">
        <DropdownMenuItem asChild>
          <Link
            href={"/settings"}
            className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2"
          >
            <IoSettingsOutline className="w-4 h-4 sm:w-5 sm:h-5" />
            <p className="text-sm sm:text-[15px]">Settings</p>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="dark:hover:bg-gray-700 flex gap-2 items-center !p-2 cursor-pointer"
          onClick={(e) => e.preventDefault()}
        >
          <ConfirmPopUp
            handleConfirm={handleLogout}
            title="Logout"
            description="Are you sure you want to logout?"
            triggerText={
              <div className="flex gap-2 items-center w-full">
                <IoLogOutOutline className="w-4 h-4 sm:w-5 sm:h-5" />
                <p className="text-sm sm:text-[15px]">Log out</p>
              </div>
            }
          />
        </DropdownMenuItem>
      </DropdownMenuGroup>
    </DropdownMenuContent>
  );
}
