import React from "react";
import TopBanner from "../home/components/TopBanner";
import Influencers from "../landing/components/Influencers";
import GetStarted from "../landing/components/GetStarted";
import HowItWorks from "../landing/components/HowItWorks";
import CheckByPlatform from "../landing/components/CheckByPlatform";
import Features from "../landing/components/Features";
import Feedback from "../landing/components/Feedback";
import FAQ from "../landing/components/FAQ";
import InputsAndSearch from "@/modules/home/InputsAndSearch";
import { faqs, features, feedbacks, howItWorksItems } from "../onboarding/components/ListExport";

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
 
  const platforms = [
    { social: "Twitter", coverImg: "/whitehatlady.png" },
    { social: "Youtube", coverImg: "/headsetman.png" },
    { social: "Instagram", coverImg: "/whitehatlady.png" },
    { social: "Tiktok", coverImg: "/redshirtlady.png" },
  ];
 
 

  return (
    <main>
      <TopBanner />

      <span className="h-[265px] sm:h-56 md:h-52 w-full flex flex-col gap-6 md:gap-10 items-center">
        <h1
          className="text-[24px] sm:text-[35px] md:text-[40px] lg:text-5xl font-bold text-center text-transparent bg-clip-text !leading-[1.2]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #DA95FF 21%, #9746FF 63%)",
          }}
        >
          Shaping Influence by Design
        </h1>

        <InputsAndSearch />
      </span>

      <Influencers popularCards={popularCards} />

      <GetStarted />

      <HowItWorks howItWorksItems={howItWorksItems} />

      <CheckByPlatform platforms={platforms} />

      <Features features={features} />

      <Feedback feedbacks={feedbacks} />

      <FAQ faqs={faqs} />
    </main>
  );
};
