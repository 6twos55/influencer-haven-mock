"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/modules/accordion";
import { FiChevronDown } from "react-icons/fi";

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
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const handleValueChange = (value: string) => {
    setActiveItem(value === activeItem ? null : value);
  };

  return (
    <Accordion
      type="single"
      collapsible
      className="w-full space-y-8"
      onValueChange={handleValueChange}
    >
      {faqs.map((faq) => (
        <AccordionItem value={faq.item} className="border-b border-gray-300" key={faq.item}>
          <AccordionTrigger
            className={`w-full text-left text-[18px] font-semibold px-6 py-4 rounded-md transition-colors duration-200 ease-in-out flex justify-between items-center ${
              activeItem === faq.item ? "bg-[#DA95FF]" : ""
            }`}
          >
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="px-6 py-4 mt-1">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
