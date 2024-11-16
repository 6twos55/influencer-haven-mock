"use client";

import Image, { StaticImageData } from "next/image";
import HowItWorksTiles from "@/modules/landing/HowItWorksTiles";
import { useState } from "react";

type HowItWorksProps = {
  howItWorksItems: {
    key: string;
    title: string;
    content: string;
    image: StaticImageData;
  }[];
};

export default function HowItWorks({ howItWorksItems }: HowItWorksProps) {
  const [activeImage, setActiveImage] = useState(howItWorksItems[0].image);

  return (
    <section className="my-28 sm:my-32 lg:my-[225px] mx-4 sm:mx-12 md:mx-20 xl:mx-32 flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20">
      <Image
        src={activeImage}
        alt="Section image"
        quality={100}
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

        <HowItWorksTiles
          howItWorksItems={howItWorksItems}
          setActiveImage={setActiveImage}
        />
      </div>
    </section>
  );
}
