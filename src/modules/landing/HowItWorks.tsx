"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FaRegStar } from "react-icons/fa";
import { BiWallet } from "react-icons/bi";
import { FiSearch } from "react-icons/fi";

export default function HowItWorks() {
  const howItWorksItems = [
    {
      key: "1",
      icon: <FiSearch className="text-xl" />,
      title: "Search Influencers",
      content:
        "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online.",
    },
    {
      key: "2",
      icon: <BiWallet className="text-xl" />,
      title: "Purchase Securely",
      content:
        "Safely purchase through iHaven We hold your payment until the work is completed.",
    },
    {
      key: "3",
      icon: <FaRegStar className="text-xl" />,
      title: "Receive Quality Content",
      content:
        "Receive your high-quality content from influencers directly through the platform.",
    },
  ];

  const [activeItem, setActiveItem] = useState<string | null>(
    howItWorksItems[0].key
  );

  const handleValueChange = (value: string) => {
    setActiveItem(value === activeItem ? null : value);
  };

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={howItWorksItems[0].key}
      className="w-full xl:w-[85%] space-y-4 sm:space-y-6 md:space-y-8"
      onValueChange={handleValueChange}
    >
      {howItWorksItems.map((item) => (
        <AccordionItem
          value={item.key}
          className={`rounded-xl ${
            activeItem === item.key ? "text-white" : "bg-[#D9D9D9]"
          }`}
          key={item.key}
          style={{
            backgroundImage:
              activeItem === item.key
                ? "linear-gradient(to bottom, #d07aff 0%, #9746FF 100%)"
                : undefined,
          }}
        >
          <AccordionTrigger className="w-full text-left text-[15px] sm:text-lg xl:text-xl font-medium px-4 md:px-6 flex rounded-xl items-center">
            {item.title}
          </AccordionTrigger>
          <AccordionContent className="px-4 sm:px-6 pt-1 pb-3 sm:pb-5 text-sm sm:text-base md:text-lg font-light">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
