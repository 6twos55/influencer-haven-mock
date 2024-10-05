"use client";

import { useState } from "react";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { FaBolt } from "react-icons/fa";
import RenderStars from "../RenderStars";

interface ProductCardProps {
  name: string;
  location: string;
  coverImg: string;
  respondsFast: boolean;
  social: string | null;
  price: number;
  market: string;
  stars: number;
}

export default function ProductCard({
  name,
  location,
  coverImg,
  respondsFast,
  social,
  price,
  market,
  stars,
}: ProductCardProps) {
  const [liked, setLiked] = useState(false);

  const handleLikedChange = () => {
    setLiked((previous) => !previous);
  };

  return (
    <div className="w-[270px] sm:w-[330px] md:w-[350px] lg:w-[370px] h-auto mr-4 sm:mr-5 flex-shrink-0">
      {/* Picture design */}
      <div
        className="w-full h-[200px] sm:h-[220px] lg:h-[16.6rem] bg-cover bg-center relative rounded-2xl"
        style={{ backgroundImage: `url(${coverImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-20 h-full rounded-2xl"></div>

        <div className="relative text-white p-2 sm:p-[15px] h-full w-full rounded-2xl flex flex-col justify-between">
          {/* Top section */}
          <div className="flex justify-between">
            <div>
              <h6 className="font-semibold text-sm sm:text-base lg:text-lg">{name}</h6>
              <p className="text-xs sm:text-sm lg:text-sm leading-snug">{location}</p>
            </div>

            <div onClick={handleLikedChange}>
              {liked ? (
                <AiFillHeart className="text-[24px] sm:text-[30px] text-red-600" />
              ) : (
                <AiOutlineHeart className="text-[24px] sm:text-[30px]" />
              )}
            </div>
          </div>

          {respondsFast && (
            <div className="w-full flex justify-end">
              <span className="flex items-center bg-respondsFast py-1 px-[6px] rounded-md">
                <FaBolt className="text-sm sm:text-base text-green-500" />
                <small className="text-xs sm:text-sm">Responds fast</small>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Details, price, rating */}
      <div className="p-2">
        <span className="flex justify-between">
          <div>
            {social ? (
              <h6 className="font-bold text-sm sm:text-base">{social}</h6>
            ) : (
              <p className="text-gray-500 text-sm sm:text-base">{market}</p>
            )}
          </div>
          <p className="text-[15px] sm:text-base">${price}</p>
        </span>

        {social && <p className="text-gray-500 text-xs sm:text-sm">{market}</p>}

        {/* Render stars based on the rating */}
        <span className="flex gap-[2px] sm:gap-1 mt-1 text-sm sm:text-base">{RenderStars(stars)}</span>
      </div>
    </div>
  );
}
