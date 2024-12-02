"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PiPencilSimple } from "react-icons/pi";

interface FAQ {
  faqs: {
    item: string;
    question: string;
    answer: string;
  }[];

  isEdit?: boolean;
  editAction?: (item: string) => void;
}

export default function FaqTiles({ faqs, isEdit = false, editAction }: FAQ) {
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
          <AccordionTrigger className="w-full text-left text-[14.5px] sm:text-base md:text-[17px] lg:text-lg font-semibold px-4 md:px-6 pt-3 lg:pt-4 rounded-none sm:rounded-md transition-colors duration-200 ease-in-out flex justify-between items-center">
            <div className="flex gap-3 items-center">
              {isEdit && (
                <div
                  onClick={(e: React.MouseEvent) => {
                    e.stopPropagation();
                    if (editAction) {
                      editAction(faq.item);
                    }
                  }}
                  className="p-2 cursor-pointer rounded-full bg-[#D9D9D9] dark:bg-[#13141E] dark:border dark:border-[#cccccc25] w-fit"
                >
                  <PiPencilSimple />
                </div>
              )}
              {faq.question}
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pt-1 pb-3 sm:px-6 sm:pb-4 text-[13.5px] sm:text-base xl:text-[17px] xl:leading-6">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
