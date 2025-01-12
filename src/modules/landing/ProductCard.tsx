"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import Image from "next/image";

import instagram from "../../../public/icons-instagram.svg";
import youtube from "../../../public/icons-youtube.svg";
import tiktoc from "../../../public/icons-tiktok.svg";
import twitterx from "../../../public/icons-twitterx.svg";

interface ProductCardProps {
  name: string;
  username: string;
  coverImg: string;
  socials: string[];
  price: number;
  market: string;
  description: string;
  stars: number;
  width?: string;
}

export default function ProductCard({
  name,
  username,
  coverImg,
  socials,
  price,
  market,
  description,
  stars,
  width = "w-[210px] sm:w-[270px] md:w-[350px]",
}: ProductCardProps) {
  const [marked, setMarked] = useState(false);
  const maxLength = 65;

  const handleMarkedChange = () => {
    setMarked((previous) => !previous);
  };

  const getSocialIcon = (socialType: string) => {
    switch (socialType) {
      case "instagram":
        return { src: instagram, alt: "instagram" };
      case "youtube":
        return { src: youtube, alt: "youtube" };
      case "tiktoc":
        return { src: tiktoc, alt: "tiktok" };
      case "twitterx":
        return { src: twitterx, alt: "twitter" };
      default:
        return null;
    }
  };

  return (
    <div
      className={`${width} h-auto mr-2 sm:mr-4 p-1 sm:p-2 md:p-[10px] flex-shrink-0 border-2 border-[#ccc] hover:border-[#ccc]/50 dark:hover:border-[#999]/30 dark:border-[#999]/50 hover:transition rounded-2xl sm:rounded-[22px]`}
    >
      <div
        className="w-full h-[140px] sm:h-[180px] md:h-52 bg-cover bg-center relative rounded-xl"
        style={{ backgroundImage: `url(${coverImg})` }}
      >
        <div
          className="absolute inset-0 h-full rounded-xl"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 0, 0, 0.4), transparent 40%)",
          }}
        ></div>

        <div className="relative text-white p-2 sm:py-[10px] sm:px-[14px] h-full w-full rounded-2xl flex flex-col justify-between">
          <div className="flex justify-between items-center">
            <div>
              <h6 className="font-[500] text-[12.5px] sm:text-[13.5px] md:text-sm">
                {name}
              </h6>
              <p className="text-[10px] sm:text-[11px] leading-none md:leading-snug tracking-widest">
                {username}
              </p>
            </div>

            <div
              className="rounded-full p-[5px] flex items-center bg-white cursor-pointer"
              onClick={handleMarkedChange}
            >
              {marked ? (
                <IoBookmark className="text-lg sm:text-xl md:text-[23px] text-black" />
              ) : (
                <IoBookmarkOutline className="text-lg sm:text-xl md:text-[23px] text-black" />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-1 md:p-2 pb-1">
        <span className="flex justify-between items-center mb-2 dark:text-gray-200">
          <div className="flex gap-[5px]">
            {socials.map((social, index) => {
              const icon = getSocialIcon(social);
              return icon ? (
                <Image
                  key={index}
                  src={icon.src}
                  height={25}
                  width={25}
                  className="h-[25px] w-[25px] object-cover"
                  alt={icon.alt}
                />
              ) : null;
            })}
          </div>
          <p className="text-[12px] sm:text-[13.5px] md:text-[14.5px] font-bold text-nowrap">
            from ${price}
          </p>
        </span>

        {socials.length > 0 && (
          <p className="text-gray-500 dark:text-gray-200 text-xs sm:text-[13px] mb-[6px] sm:mb-2">
            {market}
          </p>
        )}

        <p className="my-1 text-[11.6px] sm:text-[13.5px] text-gray-800 dark:text-gray-400 leading-snug">
          {description.length > maxLength
            ? description.substring(0, maxLength) + "..."
            : description}
        </p>

        <span className="flex gap-[2px] sm:gap-1 mt-[6px] items-center">
          <FaStar className="text-[#ffa72c] text-sm sm:text-base" />
          <p className="text-[11.2px] sm:text-xs font-bold">
            {stars.toFixed(1)}
          </p>
        </span>
      </div>
    </div>
  );
}