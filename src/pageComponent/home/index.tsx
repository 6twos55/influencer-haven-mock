import React from "react";
import TopBanner from "../home/components/TopBanner";
import Influencers from "../landing/components/Influencers";
import GetStarted from "../landing/components/GetStarted";
import HowItWorks from "../landing/components/HowItWorks";
import CheckByPlatform from "../landing/components/CheckByPlatform";
import Features from "../landing/components/Features";
import Feedback from "../landing/components/Feedback";
import FAQ from "../landing/components/FAQ";

import { BsArrowRight, BsChatTextFill } from "react-icons/bs";
import { GiPadlock, GiWallet } from "react-icons/gi";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
import { BiLogoFacebookSquare } from "react-icons/bi";
import { AiFillTikTok } from "react-icons/ai";
import { FaSquareInstagram, FaSquareXTwitter } from "react-icons/fa6";

import handOnLaptop from "../../../public/handonlaptop.png";
import blondeRed from "../../../public/blonderedshirt.png";
import handOnLaptop2 from "../../../public/handonlaptop.png";
import Button from "@/modules/Button";

export const HomePage = () => {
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
    <main>
      {/* Top banner section */}
      <TopBanner />

      {/* Activities section */}
      <section className="px-4 lg:px-8 xl:px-16 mt-8 mb-20">
        <Button className="flex justify-between w-full !bg-[#F8D7DA] border !border-[#F1AEB5] !text-black py-3 mb-10">
          <p>Complete your profile</p>
          <BsArrowRight className="text-lg" />
        </Button>

        <span className="flex justify-between gap-5">
          <div className="w-full flex justify-between border-2 border-gray-300 rounded-xl p-2">
            <p>Complete your profile</p>

            <Button className="flex items-center gap-1 w-full !bg-[#ADFFBF] !text-black">
              <p>Complete</p>
              <BsArrowRight className="text-lg" />
            </Button>
          </div>

          <div className="w-full flex justify-between border-2 border-gray-300 rounded-xl p-2">
            <p>Find your first client</p>

            <Button className="flex items-center gap-1 w-full !bg-primary !text-black">
              <p>Search</p>
              <BsArrowRight className="text-lg" />
            </Button>
          </div>
        </span>
      </section>

      {/* Influencer section */}
      <Influencers popularCards={popularCards} />

      {/* Get Started section */}
      <GetStarted />

      {/* How it Works section */}
      <HowItWorks howItWorksItems={howItWorksItems} />

      {/* Check by Platform section */}
      <CheckByPlatform platforms={platforms} />

      {/* Features section */}
      <Features features={features} />

      {/* Customer Feedback section */}
      <Feedback feedbacks={feedbacks} />

      {/* FAQ section */}
      <FAQ faqs={faqs} />
    </main>
  );
};
