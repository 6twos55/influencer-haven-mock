import React from "react";
import TopBanner from "../home/components/TopBanner";
import Influencers from "../landing/components/Influencers";
import GetStarted from "../landing/components/GetStarted";
import HowItWorks from "../landing/components/HowItWorks";
import CheckByPlatform from "../landing/components/CheckByPlatform";
import Features from "../landing/components/Features";
import Feedback from "../landing/components/Feedback";
import FAQ from "../landing/components/FAQ";

import handOnLaptop from "../../../public/handonlaptop.png";
import blondeRed from "../../../public/blonderedshirt.png";
import handOnLaptop2 from "../../../public/handonlaptop.png";

import wallet from "../../../public/wallet.svg";
import verified from "../../../public/verified.svg";
import chat from "../../../public/chat.svg";
import padlock from "../../../public/padlock.svg";
import InputsAndSearch from "@/modules/home/InputsAndSearch";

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
      icon: wallet,
      title: "No upfront Cost",
      body: "Search for influencer for free, No subscription, contracts or fees",
    },
    {
      icon: verified,
      title: "Verified Creators",
      body: "Every creator is verified by us. Always receive high quality content.",
    },
    {
      icon: chat,
      title: "Live chat",
      body: "Reach out to influencers and stay in touch throughtout the whole transaction",
    },
    {
      icon: padlock,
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
      faqId: "faqId-1",
      question: "What is Influencer Marketing?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      faqId: "faqId-2",
      question: "What is Influencer Haven?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      faqId: "faqId-3",
      question: " Are there any cost to join as an influencer?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      faqId: "faqId-4",
      question: "How Can I Find the Right Influencers for My Brand?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
    {
      faqId: "faqId-5",
      question: "How do I get matched with brands?",
      answer:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    },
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
