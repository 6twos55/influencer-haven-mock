"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

type HowItWorksProps = {
  howItWorksItems: {
    key: string;
    title: string;
    content: string;
    image: string;
  }[];
};

export default function HowItWorks({ howItWorksItems }: HowItWorksProps) {
  const [activeImage, setActiveImage] = useState(howItWorksItems[0].image);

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
    <section id="how-it-works" className="pt-[5rem] sm:pt-[7rem] xl:pb-[1rem] px-4 md:px-6 sm:mx-12 md:mx-18 xl:mx-32 flex flex-col md:flex-row gap-10 lg:gap-14 xl:gap-20">
      <div className="flex md:w-[50%] flex-col gap-4 sm:gap-5 md:gap-[30px] w-full">
        <span>
          <h2 className="font-bold text-[19px] sm:text-2xl md:text-[27px] xl:text-[30px] text-primary mb-1">
            How it works
          </h2>
          <p className="text-gray-500 dark:text-gray-300 text-[13.5px] md:text-base lg:text-[17px] xl:text-lg">
            Step by step on how to use Influencer Haven
          </p>
        </span>

        <Accordion
          type="single"
          collapsible
          defaultValue={howItWorksItems[0].key}
          className="w-full space-y-4 sm:space-y-6 xl:space-y-7"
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
                      : "bg-[#f4f3f4] dark:bg-transparent dark:border border-gray-400 dark:text-gray-300"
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
      </div>

      <Image
        src={activeImage}
        alt="Section image"
        quality={100}
        priority
        width={100}
        height={100}
        className="object-cover rounded-lg md:h-[400px] h-[200px] w-full md:w-[50%]"
      />
    </section>
  );
}
