import React from "react";
import ProductCard from "@/modules/landing/ProductCard";
import EditFolder from "./components/EditFolder";
import DeleteFolder from "./components/DeleteFolder";

const SavedItem = () => {
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      username: "@alex_bum",
      coverImg: "/twogirlsselfie.png",
      socials: ["instagram", "youtube", "tiktoc", "twitterx"],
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
      socials: ["instagram", "youtube", "tiktoc", "twitterx"],
      price: 200,
      market: "Music & Fashion",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.6,
    },
    {
      id: 3,
      name: "Jasmine Harry",
      username: "@jasmine_harry",
      coverImg: "/blonderedshirt.png",
      socials: ["instagram", "youtube", "tiktoc", "twitterx"],
      price: 50,
      market: "Culture & Lifestyle",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 3.9,
    },
    {
      id: 4,
      name: "Che Williams",
      username: "@che_willi",
      coverImg: "/twogirlsselfie.png",
      socials: ["instagram", "youtube", "tiktoc", "twitterx"],
      price: 450,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 5.0,
    },
    {
      id: 5,
      name: "Alex Bumgarner",
      username: "Los Angeles CA, US",
      coverImg: "/blonderedshirt.png",
      socials: ["instagram", "youtube", "tiktoc", "twitterx"],
      price: 350,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.5,
    },
  ];
  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex justify-between items-center">
        <div className="lg:text-[3rem] md:lg:text-[2rem] text-[1rem] font-medium">
          Voice Over
        </div>
        <div className="flex gap-3 items-center">
          <DeleteFolder />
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
