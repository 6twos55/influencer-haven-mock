import {Button} from "@/components/ui/button";
import FaqTiles from "@/modules/landing/FaqTiles";
import FeedbackBox from "@/modules/landing/FeedbackBox";
import FeaturesBox from "@/modules/landing/FeaturesBox";
import HowItWorks from "@/pageComponent/landing/components/HowItWorks";

import { BsChatTextFill } from "react-icons/bs";
import { GiPadlock, GiWallet } from "react-icons/gi";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
import { BiLogoFacebookSquare } from "react-icons/bi";
import { AiFillTikTok } from "react-icons/ai";
import { FaSquareInstagram, FaSquareXTwitter } from "react-icons/fa6";

import { useTheme } from "next-themes";
import { Raleway } from "next/font/google";
import Link from "next/link";
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

import React from "react";
import TopBanner from "./components/TopBanner";
import Influencers from "./components/Influencers";
import GetStarted from "./components/GetStarted";

import handOnLaptop from "../../../public/handonlaptop.png";
import blondeRed from "../../../public/blonderedshirt.png";
import handOnLaptop2 from "../../../public/handonlaptop.png";
import CheckByPlatform from "./components/CheckByPlatform";
import Features from "./components/Features";
import Feedback from "./components/Feedback";
import FAQ from "@/pageComponent/landing/components/FAQ";

const LandingPage = () => {
  // demo data
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      username: "@alex_bum",
      coverImg: "/twogirlsselfie.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareInstagram />, <FaYoutube />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareXTwitter />, <FaSquareInstagram />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareInstagram />, <AiFillTikTok />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
      price: 350,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.5,
    },
  ];
  const howItWorksItems = [
    {
      key: "1",
      title: "Search Influencers",
      content:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online.",
      image: handOnLaptop,
    },
    {
      key: "2",
      title: "Purchase Securely",
      content:
        "Safely purchase through iHaven We hold your payment until the work is completed.",
      image: blondeRed,
    },
    {
      key: "3",
      title: "Receive Quality Content",
      content:
        "Receive your high-quality content from influencers directly through the platform.",
      image: handOnLaptop2,
    },
  ];
  const platforms = [
    { social: "Twitter", coverImg: "/whitehatlady.png" },
    { social: "Youtube", coverImg: "/headsetman.png" },
    { social: "Instagram", coverImg: "/whitehatlady.png" },
    { social: "Tiktok", coverImg: "/redshirtlady.png" },
  ];
  const features = [
    {
      icon: <GiWallet />,
      title: "No upfront Cost",
      body: "Search for influencer for free, No subscription, contracts or fees",
    },
    {
      icon: <RiVerifiedBadgeFill />,
      title: "Verified Creators",
      body: "Every creator is verified by us. Always receive high quality content.",
    },
    {
      icon: <BsChatTextFill />,
      title: "Live chat",
      body: "Reach out to influencers and stay in touch throughtout the whole transaction",
    },
    {
      icon: <GiPadlock />,
      title: "Safe Checkout",
      body: "Your money is held with us untill you approve the creator’s work.",
    },
  ];
  const feedbacks = [
    {
      id: 1,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
      rating: 5,
    },
    {
      id: 2,
      name: "Jason Duches",
      picture: "/feedbackman.png",
      kind: "Influencer",
      feedback:
        "InfluenceHaven has opened doors to amazing opportunities with brands that truly resonate with my audience. It's been a game-changer for my career.",
      rating: 4,
    },
    {
      id: 3,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
      rating: 5,
    },
    {
      id: 4,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
      rating: 5,
    },
  ];
  const faqs = [
    {
      item: "item-1",
      question: "What is Influencer Marketing?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      item: "item-2",
      question: "What is Influencer Haven?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      item: "item-3",
      question: " Are there any cost to join as an influencer?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      item: "item-4",
      question: "How Can I Find the Right Influencers for My Brand?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      item: "item-5",
      question: "How do I get matched with brands?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
  ];

  return (
    <main className={`${raleway.className}`}>
      {/* Top banner section */}
      <TopBanner />

      {/* Intro section */}
      <section className="relative overflow-x-clip">
        <div className="text-center px-1 sm:px-0 py-[100px] sm:py-[125px] md:py-[150px] lg:py-[170px]">
          <h1 className="text-primary font-[700] leading-none text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] mb-[10px]">
            Find an Influencer for your brand
          </h1>

          <span>
            <p className="text-[14px] sm:text-sm md:text-base lg:text-[18.5px] leading-none text-[#374A68] dark:text-[#b8b8bc]">
              Reach out to all kinds of influencers across all platforms
            </p>
            <hr className="h-[0.5px] bg-[#A7A7A7] dark:bg-[#aeaeb2] border-none w-[28%] m-auto mt-4 sm:mt-6 md:mt-7 lg:mt-7" />
          </span>
        </div>

        {/* Right blurry circle */}
        <div
          className="absolute right-0 top-1/2 transform translate-x-[70%] lg:translate-x-[60%] xl:translate-x-[50%] -translate-y-1/2 w-[300px] h-[300px] md:w-[390px] md:h-[390px] lg:w-[420px] lg:h-[420px] xl:w-[490px] xl:h-[490px] bg-purple-500 rounded-full filter opacity-[0.89] z-0"
          style={{ filter: "blur(130px)" }}
        ></div>
      </section>

      {/* Influencer section */}
      <Influencers popularCards={popularCards} />

      {/* Get Started section */}
      <GetStarted />

      {/* How it Works section */}
      <HowItWorks howItWorksItems={howItWorksItems} />

      {/* Middle banner section */}
      <section className="relative z-10 mx-0 sm:mx-8 md:mx-10 lg:mx-14 xl:mx-32 px-4 sm:px-10 md:px-12 xl:px-14 pt-16 md:pt-24 xl:pt-32 pb-16 sm:pb-24 md:pb-36 xl:pb-48 bg-[url('/middlebanner.png')] bg-cover bg-center rounded-none sm:rounded-[30px]">
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40 h-full rounded-none sm:rounded-[30px]"></div>

        <div className="relative flex flex-col gap-8 h-full text-white">
          <h1 className="text-lg leading-snug sm:text-[22px] md:text-[28px] font-bold w-full lg:w-[55%]">
            Let influencers do the storytelling for your marketing campaign
          </h1>
          <Button variant="outline" className="w-fit">
            Sign up now
          </Button>
        </div>
      </section>

      {/* Check by Platform section */}
      <CheckByPlatform platforms={platforms} />

      {/* Features section */}
      <Features features={features} />

      {/* Customer Feedback section */}
      <Feedback feedbacks={feedbacks} />

      {/* FAQ section */}
      <FAQ faqs={faqs} />

      {/* Sign up button */}
      <section className="relative overflow-x-clip">
        {/* bottom blurry circle */}
        <div
          className="absolute left-1/2 -bottom-40 transform -translate-x-1/2 translate-y-[45%] sm:translate-y-[65%] 
             w-[500px] h-[400px] sm:w-[700px] sm:h-[600px] md:w-[800px] md:h-[700px] lg:w-[900px] lg:h-[800px] 
             bg-purple-500 rounded-full opacity-[0.89] z-0"
          style={{ filter: "blur(240px)" }}
        ></div>

        <div className="mr-2 sm:mr-0  pb-20 sm:pb-24 md:pb-40 flex justify-center">
          <Button
            variant="outline"
            className="py-3 sm:py-4 px-6 sm:px-14 md:px-20 lg:px-20 xl:px-20 border-2 font-bold rounded-[18px] text-[13px] sm:text-[15px] md:text-lg lg:text-xl z-10"
          >
            Sign up
          </Button>
        </div>
      </section>
    </main>
  );
};

export default LandingPage;
