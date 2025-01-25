import React from "react";
import Image, { StaticImageData } from "next/image";

interface PackageCardsProps {
  display: string;
  description: string;
  title: string;
  platform: string;
  price: number;
  editComponent?: React.ReactNode;
}
const PackageCards = ({
  description,
  platform,
  display,
  price,
  title,
  editComponent,
}: PackageCardsProps) => {
  return (
    <div className="p-[0.5rem] md:p-[1rem] cursor-pointer flex flex-col gap-[0.5rem] border-[#888] border rounded-xl">
      <div className="relative h-[200px] overflow-hidden rounded-lg">
        <Image
          src={display}
          height={1000}
          width={1000}
          className="h-[200px] object-cover"
          alt={""}
        />
        {editComponent}
      </div>

      <div className="flex items-start relative">
        <div className="flex text-nowrap absolute top-0 right-0 gap-2 justify-end items-end">
          <span className="text-[14px]">From</span> ${price.toLocaleString()}
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            {platform === "X" && (
              <Image
                src={"/icons-twitterx.svg"}
                height={1000}
                width={1000}
                className="h-[25px] w-[25px] object-cover"
                alt={""}
              />
            )}
            {platform === "Youtube" && (
              <Image
                src={"/icons-youtube.svg"}
                height={1000}
                width={1000}
                className="h-[25px] w-[25px] object-cover"
                alt={""}
              />
            )}
            {platform === "Instagram" && (
              <Image
                src={"/icons-instagram.svg"}
                height={1000}
                width={1000}
                className="h-[25px] w-[25px] object-cover"
                alt={""}
              />
            )}
            {platform === "Tiktok" && (
              <Image
                src={"/icons-tiktok.svg"}
                height={1000}
                width={1000}
                className="h-[25px] w-[25px] object-cover"
                alt={""}
              />
            )}
          </div>
          <span className="text-[15px] font-medium">{title}</span>
          <span className="text-[#888] line-clamp-2 text-[14px]">
            {description}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PackageCards;
