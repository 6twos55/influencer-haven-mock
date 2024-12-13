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
    <div className="p-[1rem] cursor-pointer flex flex-col gap-[1rem] border-[#888] border rounded-xl">
      <div className="relative">
        <Image
          src={display}
          height={1000}
          width={1000}
          className="h-[250px] object-cover rounded-tr-lg rounded-tl-lg"
          alt={""}
        />
        {editComponent}
      </div>

      <div className="flex items-start justify-between">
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
        <div className="flex text-nowrap gap-2 justify-end items-end">
          <span className="text-[14px]">From</span> ${price.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default PackageCards;
