"use client";

import Image from "next/image";
import HowItWorksBtns from "@/modules/landing/HowItWorksBtns";
import handOnLaptop from "../../../../public/handonlaptop.png";
import blondeRed from "../../../../public/blonderedshirt.png";
import handOnLaptop2 from "../../../../public/handonlaptop.png";
import { FiSearch } from "react-icons/fi";
import { BiWallet } from "react-icons/bi";
import { FaRegStar } from "react-icons/fa";
import { useState } from "react";

export default function HowItWorks() {
  const [activeImage, setActiveImage] = useState(handOnLaptop);

  const howItWorksItems = [
    {
      key: "1",
      icon: <FiSearch className="text-xl" />,
      title: "Search Influencers",
      content:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online.",
      image: handOnLaptop,
    },
    {
      key: "2",
      icon: <BiWallet className="text-xl" />,
      title: "Purchase Securely",
      content:
        "Safely purchase through iHaven We hold your payment until the work is completed.",
      image: blondeRed,
    },
    {
      key: "3",
      icon: <FaRegStar className="text-xl" />,
      title: "Receive Quality Content",
      content:
        "Receive your high-quality content from influencers directly through the platform.",
      image: handOnLaptop2,
    },
  ];

  return (
    <section className="my-28 sm:my-32 lg:my-[225px] mx-4 sm:mx-12 md:mx-20 xl:mx-32 flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20">
      <Image
        src={activeImage}
        alt="Section image"
        quality={100}
        className="object-contain sm:h-[560px] w-full lg:w-[470px] max-w-md lg:max-w-none xl:w-[510px]"
      />

      <div className="flex flex-col gap-[40px] sm:gap-[60px] lg:gap-[80px] w-full mt-4 md:mt-7">
        <span>
          <h2 className="font-bold text-[19px] sm:text-2xl md:text-[27px] xl:text-[30px] text-primary mb-1">
            How it works
          </h2>
          <p className="text-gray-400 text-sm md:text-base lg:text-[17px] xl:text-lg">
            Step by step on how to use Influencer Haven
          </p>
        </span>

        <HowItWorksBtns
          howItWorksItems={howItWorksItems}
          setActiveImage={setActiveImage}
        />
      </div>
    </section>
  );
}
