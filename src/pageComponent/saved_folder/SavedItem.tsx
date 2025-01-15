"use client";

import React from "react";
import ProductCard from "@/modules/landing/ProductCard";
import EditFolder from "./components/EditFolder";
import DeleteFolder from "./components/DeleteFolder";
import { useParams, useSearchParams } from "next/navigation";
const SavedItem = () => {
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      username: "@alex_bum",
      coverImg: "/twogirlsselfie.png",
      socials: "youtube",
      price: 500,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 5.0,
    },
    {
      id: 2,
      name: "Felicia Hunter",
      username: "@feliciahunter",
      coverImg: "/blonderedshirt.png",
      socials: "youtube",
      price: 200,
      market: "Music & Fashion",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.6,
    },
  ];
  const params = useParams();
  const searchParams = useSearchParams();

  const folderName = searchParams.get("folderName") || "Folder";
  const savedCount = searchParams.get("savedCount") || "0";
  const folderId = params.id;

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex justify-between items-center">
        <div className="lg:text-[3rem] md:text-[2rem] text-[1rem] font-medium">
          {folderName} <span className="text-[#888] lg:text-[2rem] md:text-[2rem] text-[0.5rem]">({savedCount})</span>
        </div>
        <div className="flex gap-3 items-center">
          <DeleteFolder folderId={folderId} />
          <EditFolder />
        </div>
      </div>
      <div className="grid mt-[1rem] grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 ">
        {popularCards.map((card) => (
          <ProductCard
            key={card.id}
            name={card.name}
            username={card.username}
            coverImg={card.coverImg}
            socials={card.socials}
            price={card.price}
            market={card.market}
            description={card.description}
            stars={card.stars}
            width="w-full"
          />
        ))}
      </div>
    </div>
  );
};

export default SavedItem;
