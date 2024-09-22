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
  stars, // A number like 3, 4.5, etc.
}: ProductCardProps) {
  const [liked, setLiked] = useState(false);

  const handleLikedChange = () => {
    setLiked((previous) => !previous);
  };

  return (
    <div className="w-fit mr-5">
      {/* Picture design */}
      <div
        className="w-[370px] h-[16.6rem] bg-cover bg-center relative rounded-2xl"
        style={{ backgroundImage: `url(${coverImg})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-20 h-full rounded-2xl"></div>

        <div className="relative text-white p-[15px] h-full w-full rounded-2xl flex flex-col justify-between">
          {/* top section */}
          <div className="flex justify-between">
            <div>
              <h6 className="font-semibold">{name}</h6>
              <p className="text-sm leading-snug">{location}</p>
            </div>

            <div onClick={handleLikedChange}>
              {liked ? (
                <AiFillHeart className="text-[30px] text-red-600" />
              ) : (
                <AiOutlineHeart className="text-[30px]" />
              )}
            </div>
          </div>

          {respondsFast && (
            <div className="w-full flex justify-end">
              <span className="flex items-center bg-respondsFast py-1 px-[6px] rounded-md">
                <FaBolt className="text-green-500" />
                <small>Responds fast</small>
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
              <h6 className="font-bold">{social}</h6>
            ) : (
              <p className="text-gray-500">{market}</p>
            )}
          </div>
          <p className="font-medium">${price}</p>
        </span>
        
        {social && <p className="text-gray-500">{market}</p>}

        {/* Render stars based on the rating */}
        <span className="flex gap-1 mt-1">{RenderStars(stars)}</span>
      </div>
    </div>
  );
}
