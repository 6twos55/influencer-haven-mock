"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BsPersonFill } from "react-icons/bs";
import { PiMagnifyingGlass, PiMoneyWavy } from "react-icons/pi";
import { BsArrowRight } from "react-icons/bs";
import InputsAndSearch from "@/modules/home/InputsAndSearch";
import bannerDark from "../../../../public/dark-banner.jpg";
import bannerLight from "../../../../public/light-banner.jpg";
import { Filters } from "../../../../utils/type";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface TopBannerProps {
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export default function TopBanner({ setFilters }: TopBannerProps) {
  const [banner, setBanner] = useState(bannerLight);

  const { theme } = useTheme();

  useEffect(() => {
    if (theme !== "light") {
      setBanner(bannerDark);
    } else {
      setBanner(bannerLight);
    }
  }, [theme]);

  const authorization = useSelector((state: RootState) => state.userToken);
  const userData = useSelector((state: RootState) => state.auth);

  const regularProfile = userData.isProfileComplete?.regularProfile || "";
  const influencerSet = userData.isProfileComplete?.influencerSet;

  const profileCard = !regularProfile
    ? {
        heading: "Complete your profile",
        label: "Help clients know more about you.",
        icon: (
          <BsPersonFill className="text-[12px] sm:text-lg lg:text-xl text-white" />
        ),
        href: "/profile",
        buttonLabel: "Complete",
      }
    : !influencerSet
    ? {
        heading: "Set up your influencer profile",
        label: "Create FAQs and packages to attract clients.",
        icon: (
          <BsPersonFill className="text-[12px] sm:text-lg lg:text-xl text-white" />
        ),
        href: "/profile",
        buttonLabel: "Set Up",
      }
    : {
        heading: "Your profile is complete!",
        label: "You're all set to connect with clients.",
        icon: (
          <BsPersonFill className="text-[12px] sm:text-lg lg:text-xl text-white" />
        ),
        href: "/profile",
        buttonLabel: "Edit profile",
      };

  const cards = [
    profileCard,
    {
      heading: "Earn money through referrals",
      label: "Invite friends and earn",
      icon: (
        <PiMoneyWavy className="text-[12px] sm:text-lg lg:text-xl text-white" />
      ),
      href: "/refer",
      buttonLabel: "Refer",
    },
  ];

  if (userData?.accountType === "searching") {
    cards.push({
      heading: "Find an influencer",
      label: "Explore opportunities to get started.",
      icon: (
        <PiMagnifyingGlass className="text-[12px] sm:text-lg lg:text-xl text-white" />
      ),
      href: "/discover",
      buttonLabel: "Discover",
    });
  }

  return (
    <section
      style={{ backgroundImage: `url(${banner.src})` }}
      className={` ${
        authorization.isAuthenticated === true
          ? "h-[70vh] lg:h-[78vh] xl:h-[80vh]"
          : " h-[80vh] md:h-[70vh] lg:h-[95vh] xl:h-[80vh]"
      } w-full bg-cover bg-left-bottom md:bg-center bg-no-repeat relative pt-28 sm:pt-36 pb-5 sm:pb-8 md:pb-10 z-10`}
    >
      <div className="absolute inset-0  bg-black bg-opacity-0 dark:bg-opacity-20 h-full"></div>
      {authorization.isAuthenticated === true ? (
        <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 justify-between h-full ">
          <div className="w-full z-10 sm:w-[360px] md:w-[420px] lg:w-[500px] pl-3 sm:pl-5 md:pl-7 lg:pl-8 xl:pl-16">
            <h1 className="text-white text-[34px] sm:text-[35px] md:text-[40px] lg:text-[44px] xl:text-5xl font-semibold py-2 leading-none">
              Welcome back, <br />
              <span className="text-black dark:text-primary">
                {userData.profile.firstname}
              </span>
            </h1>
          </div>

          <div className="flex w-full h-fit overflow-x-scroll scrollable lg:flex-row lg:overflow-x-auto gap-4 md:gap-6 xl:gap-8  px-3 sm:px-5 md:px-7 lg:px-8 xl:px-16">
            {cards.map((card) => (
              <div
                key={card.href}
                className="w-[80%] lg:w-[90%] bg-white dark:bg-[#1a1a1a] flex flex-col justify-between items-start gap-4 p-4 rounded-2xl border border-gray-400 dark:border-gray-500 flex-shrink-0 lg:flex-shrink"
              >
                <div className="flex gap-2 items-center">
                  <div className="h-8 sm:h-12 w-8 sm:w-12 flex items-center justify-center rounded-full bg-primary">
                    {card.icon}
                  </div>
                  <span className="flex flex-col gap-[2px] lg:gap-[3px]">
                    <h6 className="text-sm sm:text-base xl:text-[17px] font-semibold dark:text-white tracking-wide dark:tracking-wider">
                      {card.heading}
                    </h6>
                    <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm tracking-wide">
                      {card.label}
                    </p>
                  </span>
                </div>
                <div className="flex w-full items-end justify-end">
                  <Button asChild>
                    <Link href={card.href}>
                      {card.buttonLabel} <BsArrowRight />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-4 lg:px-8 xl:px-16 relative flex flex-col gap-8 sm:gap-12 md:gap-14 justify-between sm:justify-end h-full">
          <div className="w-[100%] md:w-[70%] flex flex-col gap-2">
            <h1 className="text-[#E5E5FF] text-[40px] md:text-[50px] lg:text-[70px] font-semibold py-2 leading-none">
              Building Influential{" "}
              <span className="dark:text-[#DA95FF] text-black">
                Partnerships.
              </span>
            </h1>

            <p
              className="text-white md:text-[18px] lg:text-[20px] md:w-[70%] font-inter font-[500] leading-6"
              style={{ letterSpacing: "0.2px" }}
            >
              A space where influencers and brand owners can connect,
              collaborate, and grow together.
            </p>
          </div>

          <InputsAndSearch setFilters={setFilters} />
        </div>
      )}
    </section>
  );
}
