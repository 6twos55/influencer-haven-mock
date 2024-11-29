"use client";

import { useState } from "react";
import { LuSettings2 } from "react-icons/lu";
import { MdOutlineCancel } from "react-icons/md";
import { FaYoutube } from "react-icons/fa";
import { BiLogoFacebookSquare } from "react-icons/bi";
import { AiFillTikTok } from "react-icons/ai";
import { FaSquareInstagram, FaSquareXTwitter } from "react-icons/fa6";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import DiscoverCard from "@/modules/discover/DiscoverCard";

export const FiltersAndCards = () => {
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      username: "@alex_bum",
      coverImg: "/twogirlsselfie.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareInstagram />, <FaYoutube />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareXTwitter />, <FaSquareInstagram />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareInstagram />, <AiFillTikTok />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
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
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
      price: 350,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.5,
    },
  ];

  const [open, setOpen] = useState<Boolean>(true);

  const handleOpen = () => {
    setOpen((prev) => !prev);
  };

  return (
    <section className="my-20">
      {!open && (
        <div
          className={`flex gap-[6px] items-center py-3 pr-0 ${
            open ? "pl-7" : "pl-4"
          }`}
        >
          <LuSettings2
            className="hover:cursor-pointer text-lg"
            onClick={handleOpen}
          />
        </div>
      )}

      <div className="flex">
        {open && (
          <div className="w-[15%]">
            <div
              className={`flex gap-[6px] items-center pb-3 pt-1 pr-0 ${
                open ? "pl-7" : "pl-4"
              }`}
            >
              <LuSettings2
                className="hover:cursor-pointer text-lg"
                onClick={handleOpen}
              />

              <span className="w-full flex items-center justify-between">
                <p className="text-lg font-bold leading-none">Filters</p>
                <MdOutlineCancel
                  className="hover:cursor-pointer text-lg"
                  onClick={handleOpen}
                />
              </span>
            </div>

            <aside className="border border-b-0 border-l-0 border-gray-400">
              <span className="flex flex-col gap-5 p-7 border-b border-b-gray-400">
                <h2 className="text-lg font-bold leading-none">Sort by</h2>

                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Trending" id="Trending" />
                    <label
                      htmlFor="Trending"
                      className="text-sm font-medium leading-none"
                    >
                      Trending
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Featured" id="Featured" />
                    <label
                      htmlFor="Featured"
                      className="text-sm font-medium leading-none"
                    >
                      Featured
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Recent" id="Recent" />
                    <label
                      htmlFor="Recent"
                      className="text-sm font-medium leading-none"
                    >
                      Recent
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Relevant" id="Relevant" />
                    <label
                      htmlFor="Relevant"
                      className="text-sm font-medium leading-none"
                    >
                      Relevant
                    </label>
                  </div>
                </RadioGroup>
              </span>

              <span className="flex flex-col gap-5 p-7 border-b border-b-gray-400">
                <h2 className="text-lg font-bold leading-none">Prices</h2>

                <RadioGroup className="flex flex-col gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="$10-$50" id="$10-$50" />
                    <label
                      htmlFor="$10-$50"
                      className="text-sm font-medium leading-none"
                    >
                      $10-$50
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="$50-$100" id="$50-$100" />
                    <label
                      htmlFor="$50-$100"
                      className="text-sm font-medium leading-none"
                    >
                      $50-$100
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="$100-$500" id="$100-$500" />
                    <label
                      htmlFor="$100-$500"
                      className="text-sm font-medium leading-none"
                    >
                      $100-$500
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="$500-$1000" id="$500-$1000" />
                    <label
                      htmlFor="$500-$1000"
                      className="text-sm font-medium leading-none"
                    >
                      $500-$1000
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="$1000-$5000+" id="$1000-$5000+" />
                    <label
                      htmlFor="$1000-$5000+"
                      className="text-sm font-medium leading-none"
                    >
                      $1000-$5000+
                    </label>
                  </div>
                </RadioGroup>
              </span>

              <span className="flex flex-col gap-5 p-7 border-b border-b-gray-400">
                <h2 className="text-lg font-bold leading-none">Gender</h2>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox value="Male" id="Male" />
                    <label
                      htmlFor="Male"
                      className="text-sm font-medium leading-none"
                    >
                      Male
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox value="Female" id="Female" />
                    <label
                      htmlFor="Female"
                      className="text-sm font-medium leading-none"
                    >
                      Female
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox value="Others" id="Others" />
                    <label
                      htmlFor="Others"
                      className="text-sm font-medium leading-none"
                    >
                      Others
                    </label>
                  </div>
                </div>
              </span>

              <span className="flex flex-col gap-5 p-7">
                <h2 className="text-lg font-bold leading-none">Followers</h2>

                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1k-10k" id="1k-10k" />
                    <label
                      htmlFor="1k-10k"
                      className="text-sm font-medium leading-none"
                    >
                      1k-10k
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="10k-100k" id="10k-100k" />
                    <label
                      htmlFor="10k-100k"
                      className="text-sm font-medium leading-none"
                    >
                      10k-100k
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="100k-500k" id="100k-500k" />
                    <label
                      htmlFor="100k-500k"
                      className="text-sm font-medium leading-none"
                    >
                      100k-500k
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="500k-1m" id="500k-1m" />
                    <label
                      htmlFor="500k-1m"
                      className="text-sm font-medium leading-none"
                    >
                      500k-1m
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1m-5m" id="1m-5m" />
                    <label
                      htmlFor="1m-5m"
                      className="text-sm font-medium leading-none"
                    >
                      1m-5m
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="5m-10m" id="5m-10m" />
                    <label
                      htmlFor="5m-10m"
                      className="text-sm font-medium leading-none"
                    >
                      5m-10m
                    </label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="10m+" id="10m+" />
                    <label
                      htmlFor="10m+"
                      className="text-sm font-medium leading-none"
                    >
                      10m+
                    </label>
                  </div>
                </RadioGroup>
              </span>
            </aside>
          </div>
        )}

        <span
          className={`w-[100%] grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-3 xl:gap-4 px-1 sm:px-2 md:px-3 lg:px-4 ${
            open ? "lg:gap-3" : "lg:gap-4"
          }`}
        >
          {popularCards.map((card) => (
            <DiscoverCard
              key={card.id}
              name={card.name}
              username={card.username}
              coverImg={card.coverImg}
              socials={card.socials}
              price={card.price}
              market={card.market}
              description={card.description}
              stars={card.stars}
            />
          ))}
        </span>
      </div>
    </section>
  );
};
