"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import React, { useState } from "react";
import TopBanner from "./components/TopBanner";
import Influencers from "./components/Influencers";
import GetStarted from "./components/GetStarted";
import HowItWorks from "./components/HowItWorks";
import CheckByPlatform from "./components/CheckByPlatform";
import Features from "./components/Features";
import Feedback from "./components/Feedback";
import FAQ from "./components/FAQ";
import InputsAndSearch from "@/modules/home/InputsAndSearch";
import {
  faqs,
  features,
  feedbacks,
  howItWorksItems,
} from "../onboarding/components/ListExport";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import twitterBanner from "../../../public/whitehatlady.png";
import youtubeBanner from "../../../public/headsetman.png";
import instagramBanner from "../../../public/whitehatlady.png";
import tiktokBanner from "../../../public/redshirtlady.png";
import middlebanner from "../../../public/middlebanner.png";

export const HomePage = () => {
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      username: "@alex_bum",
      coverImg: "/twogirlsselfie.png",
      socials: "instagram",
      price: 500,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 5.0,
    },
    {
      id: 2,
      name: "Felicia Hunter",
      username: "@feliciahunter",
      coverImg: "/blonderedshirt.png",
      socials: "instagram",
      price: 200,
      market: "Music & Fashion",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.6,
    },
    {
      id: 3,
      name: "Jasmine Harry",
      username: "@jasmine_harry",
      coverImg: "/blonderedshirt.png",
      socials: "instagram",

      price: 50,
      market: "Culture & Lifestyle",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 3.9,
    },
    {
      id: 4,
      name: "Che Williams",
      username: "@che_willi",
      coverImg: "/twogirlsselfie.png",
      socials: "instagram",
      price: 450,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 5.0,
    },
    {
      id: 5,
      name: "Alex Bumgarner",
      username: "Los Angeles CA, US",
      coverImg: "/blonderedshirt.png",
      socials: "instagram",
      price: 350,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.5,
    },
  ];

  const authentication = useSelector((state: RootState) => state.userToken);

  const platforms = [
    { social: "Twitter(X)", coverImg: twitterBanner.src },
    { social: "Youtube", coverImg: youtubeBanner.src },
    { social: "Instagram", coverImg: instagramBanner.src },
    { social: "Tiktok", coverImg: tiktokBanner.src },
  ];

  // pasted the defaultFilters obj and filters state to prevent errors with <InputsAndSearch /> (till filter implementation is done for the home/landing page) - Original location is in discover page
  const defaultFilters = {
    priceRange: "",
    duration: "",
    platform: "",
    category: "",
  };
  const [filters, setFilters] = useState(defaultFilters);

  return (
    <main>
      <TopBanner setFilters={setFilters} />

      {authentication.isAuthenticated === true ? (
        <span className="flex flex-col my-6 sm:my-8 sm:h-40 md:h-48 px-3 sm:px-4 md:px-10 lg:px-14 gap-6 md:gap-10 items-center">
          <h1
            className="text-[24px] sm:text-[35px] md:text-[40px] lg:text-5xl font-bold text-center text-transparent bg-clip-text !leading-[1.2]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #DA95FF 21%, #9746FF 63%)",
            }}
          >
            Shaping Influence by Design
          </h1>

          <InputsAndSearch setFilters={setFilters} />
        </span>
      ) : (
        <section className="relative overflow-hidden">
          <div className="text-center px-1 sm:px-0 py-[100px] sm:py-[125px] md:py-[150px] lg:py-[170px]">
            <h1 className="text-primary font-[700] leading-none text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] mb-[10px]">
              Find an Influencer for your brand
            </h1>

            <span>
              <p className="text-[14px] sm:text-sm md:text-base lg:text-[18.5px] leading-none text-[#374A68] dark:text-[#b8b8bc]">
                Discover and collaborate with influencers across all platforms
              </p>
              <hr className="h-[0.5px] bg-[#A7A7A7] dark:bg-[#aeaeb2] border-none w-[28%] m-auto mt-4 sm:mt-6 md:mt-7 lg:mt-7" />
            </span>
          </div>

          <div className="absolute right-0 top-1/2 transform translate-x-[70%] lg:translate-x-[60%] xl:translate-x-[50%] -translate-y-1/2 w-[300px] h-[300px] md:w-[390px] md:h-[390px] lg:w-[420px] lg:h-[420px] xl:w-[490px] xl:h-[490px] bg-purple-500 rounded-full filter opacity-[0.4]  blur-[256px] z-0"></div>
        </section>
      )}

      <Influencers popularCards={popularCards} />

      {authentication.isAuthenticated === false && <GetStarted />}

      <HowItWorks howItWorksItems={howItWorksItems} />

      {authentication.isAuthenticated === false && (
        <section
          style={{ backgroundImage: `url(${middlebanner.src})` }}
          className="relative z-10 mt-[4rem] sm:mt-[8rem] mx-0 sm:mx-8 md:mx-10 lg:mx-14 xl:mx-32 px-4 sm:px-10 md:px-12 xl:px-14 pt-16 md:pt-24 xl:pt-32 pb-16 sm:pb-24 md:pb-36 xl:pb-48 bg-cover bg-center rounded-none sm:rounded-[30px]"
        >
          <div className="absolute inset-0 bg-black bg-opacity-40 h-full rounded-none sm:rounded-[30px]"></div>

          <div className="relative flex flex-col gap-8 h-full text-white">
            <h1 className="text-lg leading-snug sm:text-[22px] md:text-[28px] font-bold w-full lg:w-[55%]">
              Let influencers do the storytelling for your marketing campaign
            </h1>
            <Button asChild>
              <Link href={"/signup"} className="w-fit">
                Create an account
              </Link>
            </Button>
          </div>
        </section>
      )}

      <CheckByPlatform platforms={platforms} />

      {authentication.isAuthenticated === false && (
        <Features features={features} />
      )}

      {authentication.isAuthenticated === false && (
        <Feedback feedbacks={feedbacks} />
      )}

      <FAQ faqs={faqs} />

      {authentication.isAuthenticated === false && (
        <section className="relative overflow-hidden">
          <div className="mr-2 sm:mr-0  pb-20 sm:pb-24 md:pb-40 flex justify-center">
            <Button variant="outline" asChild>
              <Link
                href={"/signup"}
                className="py-4 sm:py-6 px-7 sm:px-14 md:px-20 lg:px-20 xl:px-20 border-2 font-bold !rounded-[18px] text-[14px] sm:text-[15px] md:text-lg lg:text-xl z-10"
              >
                Sign up
              </Link>
            </Button>
          </div>
        </section>
      )}
    </main>
  );
};
