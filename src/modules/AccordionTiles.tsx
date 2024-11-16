"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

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

export default function AccordionTiles() {
  const [activeItem, setActiveItem] = useState<string | null>(faqs[0].item);

  const handleValueChange = (value: string) => {
    setActiveItem(value === activeItem ? null : value);
  };

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={faqs[0].item}
      className="w-full space-y-3 sm:space-y-6 md:space-y-7 lg:space-y-8"
      onValueChange={handleValueChange}
    >
      {faqs.map((faq) => (
        <AccordionItem
          value={faq.item}
          className={`rounded-2xl sm:rounded-3xl ${
            activeItem === faq.item
              ? "text-white"
              : "bg-[#D9D9D9] dark:bg-transparent dark:border border-gray-400"
          }`}
          key={faq.item}
          style={{
            backgroundImage:
              activeItem === faq.item
                ? "linear-gradient(to bottom, #d07aff 0%, #9746FF 100%)"
                : undefined,
          }}
        >
          <AccordionTrigger
            className="w-full text-left text-[13.8px] sm:text-[16px] md:text-[18px] font-semibold px-4 py-4 md:px-6 md:py-4 rounded-none sm:rounded-md transition-colors duration-200 ease-in-out flex justify-between items-center"
          >
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-1 pb-3 sm:px-6 sm:pb-4 text-[13px] sm:text-base xl:text-[17px] xl:leading-6">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
