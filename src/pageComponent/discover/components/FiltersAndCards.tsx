"use client";

import { useState } from "react";
import { LuSettings2 } from "react-icons/lu";
import { FiX } from "react-icons/fi";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import ProductCard from "@/modules/landing/ProductCard";

export const FiltersAndCards = () => {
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
    {
      id: 6,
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
    {
      id: 7,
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
    {
      id: 8,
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
    {
      id: 9,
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
    {
      id: 10,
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
    {
      id: 11,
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
    {
      id: 12,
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
    {
      id: 13,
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
    {
      id: 14,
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

  const sortByOptions = ["Trending", "Featured", "Recent", "Relevant"];
  const priceOptions = [
    "$10-$50",
    "$50-$100",
    "$100-$500",
    "$500-$1000",
    "$1000-$5000+",
  ];
  const genderOptions = ["Male", "Female", "Others"];
  const followersOptions = [
    "1k-10k",
    "10k-100k",
    "100k-500k",
    "500k-1m",
    "1m-5m",
    "5m-10m",
    "10m+",
  ];

  const [open, setOpen] = useState<Boolean>(true);
  const handleOpen = () => {
    setOpen((prev) => !prev);
  };

  return (
    <section className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex items-center justify-between">
        <div className="lg:text-[3rem] md:lg:text-[2rem] text-[1rem] font-medium">
          Discover
        </div>
        {!open && (
          <div
            onClick={handleOpen}
            className="cursor-pointer flex gap-[6px] items-center py-2 sm:py-3 pr-0 pl-2 md:pl-3 lg:pl-4"
          >
            <p className="text-base sm:text-[17px] lg:text-[19px] xl:text-xl font-bold leading-none">
              Filters
            </p>{" "}
            <LuSettings2 className="text-lg" />
          </div>
        )}
      </div>

      <div className="flex items-start gap-[2rem] relative">
        {open && (
          <div className="w-[200px] sm:w-[30%] md:w-[25%] lg:w-[17%] absolute lg:static top-0 left-0 z-50 lg:z-auto h-fit lg:h-auto bg-white dark:bg-[#101010] border border-gray-400 lg:border-none shadow-[10px_10px_6px_-1px_rgba(0,0,0,0.1),4px_4px_4px_-1px_rgba(0,0,0,0.06)] lg:shadow-none">
            <div className="flex gap-2 xl:gap-3 items-center pb-3 pt-3 lg:pt-1 pr-2 lg:pr-0 pl-4 lg:pl-5 xl:pl-6">
              <LuSettings2
                className="hover:cursor-pointer text-base sm:text-lg md:text-xl"
                onClick={handleOpen}
              />
              <span className="w-full flex items-center justify-between">
                <p className="text-base sm:text-[17px] lg:text-[19px] xl:text-xl font-bold">
                  Filters
                </p>
                <FiX
                  className="cursor-pointer text-base sm:text-lg md:text-xl"
                  onClick={handleOpen}
                />
              </span>
            </div>

            <aside className="border border-b-0 border-l-0 border-r-0 lg:border-r border-gray-400">
              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7 border-b border-b-gray-400">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Sort by
                </h2>
                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-2 sm:gap-4"
                >
                  {sortByOptions.map((option) => (
                    <div className="flex items-center space-x-2" key={option}>
                      <RadioGroupItem value={option} id={option} />
                      <label
                        htmlFor={option}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {option}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </span>

              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7 border-b border-b-gray-400">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Prices
                </h2>
                <RadioGroup className="flex flex-col gap-2 sm:gap-4">
                  {priceOptions.map((price) => (
                    <div className="flex items-center space-x-2" key={price}>
                      <RadioGroupItem value={price} id={price} />
                      <label
                        htmlFor={price}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {price}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </span>

              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7 border-b border-b-gray-400">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Gender
                </h2>
                <div className="flex flex-col gap-2 sm:gap-4">
                  {genderOptions.map((gender) => (
                    <div className="flex items-center space-x-2" key={gender}>
                      <Checkbox value={gender} id={gender} />
                      <label
                        htmlFor={gender}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {gender}
                      </label>
                    </div>
                  ))}
                </div>
              </span>

              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Followers
                </h2>
                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-2 sm:gap-4"
                >
                  {followersOptions.map((range) => (
                    <div className="flex items-center space-x-2" key={range}>
                      <RadioGroupItem value={range} id={range} />
                      <label
                        htmlFor={range}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {range}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </span>
            </aside>
          </div>
        )}

        <div
          className={`w-[100%] grid grid-cols-1 ${
            open ? "lg:gap-3 md:grid-cols-3" : "lg:gap-4 md:grid-cols-4"
          }`}
        >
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
    </section>
  );
};
