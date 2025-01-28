"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image, { StaticImageData } from "next/image";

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
    <section className="my-28 sm:my-32 lg:my-[225px] mx-4 sm:mx-12 md:mx-20 xl:mx-32 flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20">
      <Image
        src={activeImage}
        alt="Section image"
        quality={100}
        width={100}
        height={100}
        className="object-contain sm:h-[560px] w-full lg:w-[470px] max-w-md lg:max-w-none xl:w-[510px]"
      />

      <div className="flex flex-col gap-[40px] sm:gap-[60px] lg:gap-[70px] xl:gap-[80px] w-full mt-4 md:mt-7">
        <span>
          <h2 className="font-bold text-[19px] sm:text-2xl md:text-[27px] xl:text-[30px] text-primary mb-1">
            How it works
          </h2>
          <p className="text-gray-400 text-[13.5px] md:text-base lg:text-[17px] xl:text-lg">
            Step by step on how to use Influencer Haven
          </p>
        </span>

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
      </div>
    </section>
  );
}
