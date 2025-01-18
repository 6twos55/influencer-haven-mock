"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { StaticImageData } from "next/image";

type HowItWorksProps = {
  howItWorksItems: {
    key: string;
    title: string;
    content: string;
    image: StaticImageData;
  }[];
  setActiveImage: (image: StaticImageData) => void;
};

export default function HowItWorksTiles({
  howItWorksItems,
  setActiveImage,
}: HowItWorksProps) {
  const [activeItem, setActiveItem] = useState<string | null>(
    howItWorksItems[0].key
  );

  const handleValueChange = (value: string) => {
    const selectedItem = howItWorksItems.find((item) => item.key === value);
    setActiveItem(value === activeItem ? null : value);

    if (selectedItem) {
      setActiveImage(selectedItem.image);
    }
  };

  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={howItWorksItems[0].key}
      className="w-full xl:w-[85%] space-y-4 sm:space-y-6 xl:space-y-7"
      onValueChange={handleValueChange}
    >
      {howItWorksItems && howItWorksItems.length > 0 ? (
        <>
          {howItWorksItems.map((item) => (
            <AccordionItem
              value={item.key}
              className={`rounded-xl ${
                activeItem === item.key
                  ? "text-white"
                  : "bg-[#D9D9D9] text-black"
              }`}
              key={item.key}
              style={{
                backgroundImage:
                  activeItem === item.key
                    ? "linear-gradient(to bottom, #d07aff 0%, #9746FF 100%)"
                    : undefined,
              }}
            >
              <AccordionTrigger className="w-full text-left text-[14.5px] sm:text-[17px] xl:text-xl font-medium pt-3 lg:pt-4 px-4 md:px-4 lg:px-6 flex rounded-xl items-center">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="px-4 sm:px-6 pt-1 pb-3 sm:pb-5 text-[13.5px] sm:text-base font-light">
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </>
      ) : (
        <></>
      )}
    </Accordion>
  );
}
