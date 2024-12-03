"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import btc from "../../../public/blonderedshirt.png";
import {
  PiStarFill,
  PiInstagramLogoFill,
  PiXLogoFill,
  PiNotePencil,
  PiHeart,
  PiShare,
  PiYoutubeLogoFill,
  PiTiktokLogoFill,
  PiChartLineDown,
  PiChartLineUp,
  PiPencilSimple,
} from "react-icons/pi";
import FaqTiles from "@/modules/landing/FaqTiles";
import Header from "@/modules/Header";
import { RatingRow, RenderStars, ReviewCard } from "@/modules/RenderRating";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import EditProfile from "./components/EditProfile";
import EditFAQ from "./components/EditFAQ";
import EditPackage from "./components/EditPackage";
import apiRequest from "../../../utils/apiRequest";

const posts = [
  {
    id: 1,
    image: btc,
    platforms: ["Instagram", "X"],
    title: "Twitter tweet",
    description:
      "I’d post on my Instagram/YouTube a time in five days equipped business student with great ideas as to how I can market ",
    price: "from $200",
  },
  {
    id: 2,
    image: btc,
    platforms: ["Instagram", "Tiktok"],
    title: "Instagram post",
    description:
      "Reach out to my 10k+ followers on Instagram equipped business student with great ideas as to how I can market",
    price: "from $300",
  },
  {
    id: 3,
    image: btc,
    platforms: ["YouTube", "X"],
    title: "YouTube collaboration",
    description:
      "Collaborate on a video to reach a broad audience equipped business student with great ideas as to how I can market",
    price: "from $400",
  },
  {
    id: 4,
    image: btc,
    platforms: ["Instagram", "X"],
    title: "Sponsored story",
    description:
      "I’ll share a story about your product/service equipped business student with great ideas as to how I can market",
    price: "from $150",
  },
  {
    id: 5,
    image: btc,
    platforms: ["X", "Tiktok"],
    title: "Social media campaign",
    description:
      "A dedicated campaign across multiple platforms equipped business student with great ideas as to how I can market",
    price: "from $500",
  },
  {
    id: 6,
    image: btc,
    platforms: ["YouTube", "Instagram"],
    title: "Exclusive video review",
    description:
      "In-depth video review posted within 7 days equipped business student with great ideas as to how I can market (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
    price: "from $600",
  },
];
const faqs = [
  {
    item: "item-1",
    question: "What is Influencer Marketing?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
  {
    item: "item-2",
    question: "What is Influencer Haven?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
  {
    item: "item-3",
    question: " Are there any cost to join as an influencer?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
];

const counts: string[] = ["2.5k", "1.8k", "1.2k", "600", "300"];

type UserType = {
accountType: string
}

const ProfilePage = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [user, setUser] = useState<UserType | []>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const handleEdit = (item: string) => {
    console.log(`Editing item: ${item}`);
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        // setLoading(true);
        const response = await apiRequest("GET", "/user");
        console.log(response);

        if (response.success) {
          console.log("success fetch user data");
        }

        // const data = await response.json();
        // setUser(data);
        // console.log(user.accountType);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex gap-5 items-end justify-end">
        <div className="flex items-center gap-3">
          <div className="flex cursor-pointer gap-2 items-center ">
            <PiShare />
            <span className="hidden md:flex">Share</span>
          </div>
          <div className="flex ml-3 md:ml-0 cursor-pointer gap-2 items-center ">
            <PiHeart />
            <span className="hidden md:flex">Save</span>
          </div>
          <EditProfile />
        </div>
      </div>

      <div className="rounded-lg mt-5 md:h-[30vh] h-[20vh] bg-[#D9D9D9] dark:bg-[#13141E] "></div>
      <div className="flex items-start justify-center">
        <div className="rounded-lg md:p-5 p-2 w-[95%] gap-4 md:gap-0 flex flex-col md:flex-row items-start justify-between shadow-lg -mt-10 dark:bg-[#13141E] dark:border dark:border-[#383838] bg-[#F9F9F9]">
          <div className="flex md:items-center items-start gap-4 ">
            <Image
              src={btc}
              height={1000}
              width={1000}
              className="h-[5rem] w-[5rem] md:h-[10rem] md:w-[10rem] lg:h-[12rem] lg:w-[12rem] object-cover rounded-full "
              alt={""}
            />
            <div className="flex flex-col md:gap-2 ">
              <div className="flex flex-col md:flex-row md:gap-2 md:items-center">
                <span className="font-medium text-[16px] font-raleway">
                  Alex Bumgarner
                </span>
                <span className="text-[#888]">@alex</span>
              </div>
              <span className="text-[#888] mt-2 md:mt-0 text-[14px]">
                Crypto, Web3, Technology
              </span>
              <div className="flex items-center gap-2">
                <PiStarFill />
                <span className="font-medium text-[16px]">4.5</span>
                <span className="text-[#888] text-[14px] ">(40)</span>
              </div>
              <div className="hidden md:flex flex-wrap gap-2">
                <div className="flex gap-2 p-1 bg-[#dabdff3c]  rounded-lg border border-[#ccc] items-center">
                  <div className="bg-white p-1.5 rounded-lg  dark:bg-[#13141E]">
                    <PiInstagramLogoFill />
                  </div>{" "}
                  <span className="text-[14px]"> 10k Followers</span>
                </div>
                <div className="flex gap-2 p-1 bg-[#dabdff3c]  rounded-lg border border-[#ccc] items-center">
                  <div className="bg-white p-1.5 rounded-lg  dark:bg-[#13141E]">
                    <PiXLogoFill />
                  </div>{" "}
                  <span className="text-[14px]"> 124k Followers</span>
                </div>
              </div>
            </div>
          </div>
          <div className="flex md:hidden flex-wrap gap-2">
            <div className="flex gap-2 p-1 px-1.5 bg-[#dabdff3c]  rounded-lg border border-[#ccc] items-center">
              <div className="bg-white p-1.5 rounded-lg  dark:bg-[#13141E]">
                <PiInstagramLogoFill />
              </div>{" "}
              <span className="text-[14px]"> 10k</span>
            </div>
            <div className="flex gap-2 p-1 px-1.5 bg-[#dabdff3c]  rounded-lg border border-[#ccc] items-center">
              <div className="bg-white p-1.5 rounded-lg  dark:bg-[#13141E]">
                <PiXLogoFill />
              </div>{" "}
              <span className="text-[14px]"> 124k</span>
            </div>
          </div>
          <div className="flex items-end justify-end">
            <div className="flex gap-3 flex-col md:items-center ">
              <Button className="bg-[#000] hover:bg-black dark:hover:bg-white py-[1rem] px-[3rem] font-semibold dark:bg-[#fff] text-white dark:text-black ">
                Consultation
              </Button>
              <span className="text-[#888] text-[14px]">
                Consultation fee: 10$ Per hour
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className=" mt-[1.5rem] md:mt-[3rem] flex flex-col gap-[4rem] md:gap-[8rem]  ">
        <div className="relative flex flex-col items-end px-[0.5rem] md:px-[3rem]">
          <div
            className="text-[14px] overflow-hidden"
            style={{
              display: "-webkit-box",
              WebkitLineClamp: isExpanded ? "none" : 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            I like to post videos on tiktok that are either about New Zealand or
            capturing my life in the moment. I gained a lot of my following due
            to my resemblance to Emma Chamberlain, but my followers stayed due
            to my content being interesting as I am from New Zealand living a
            very different lifestyle than teens in other countries! I am a well
            equipped business student with great ideas as to how I can market a
            product. I have hobbies such as film photography, fashion and art!
          </div>
          <Button variant={"link"} onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Show Less" : "Show More"}
          </Button>
        </div>

        <div className="flex flex-col gap-[1rem]">
          <Header
            label="Packages"
            labelButton="How it works?"
            // rightButtonLabel="See More"
            rightDisplay={<EditPackage />}
          />

          <div className="grid md:px-[2rem] lg:px-0 gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-[1rem] cursor-pointer flex flex-col gap-[1rem] border-[#888] border rounded-xl"
              >
                <div className="relative">
                  <Image
                    src={post.image}
                    height={1000}
                    width={1000}
                    className="h-[250px] object-cover rounded-lg"
                    alt={post.title}
                  />
                  <div className="p-2 text-white border border-[#cccccc25] cursor-pointer rounded-full bg-[#13141eb6] absolute right-2 top-2 w-fit">
                    <PiPencilSimple />
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      {post.platforms.map((platform, index) => (
                        <span key={index} className="text-lg">
                          {platform === "Instagram" && <PiInstagramLogoFill />}
                          {platform === "X" && <PiXLogoFill />}
                          {platform === "YouTube" && <PiYoutubeLogoFill />}
                          {platform === "Tiktok" && <PiTiktokLogoFill />}
                        </span>
                      ))}
                    </div>
                    <span className="text-[15px] font-medium">
                      {post.title}
                    </span>
                    <span className="text-[#888] line-clamp-2 text-[14px]">
                      {post.description}
                    </span>
                  </div>
                  <div className="w-[30%] flex justify-end items-end">
                    {post.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center ">
          <Button className=" py-[.5rem] w-fit px-[3rem] font-semibold  ">
            Make a custom offer
          </Button>
        </div>

        <div className="flex flex-col gap-[1rem]">
          <Header label="My FAQ" rightDisplay={<EditFAQ />} />
          <FaqTiles faqs={faqs} isEdit={true} editAction={handleEdit} />
        </div>

        <div className="flex flex-col gap-[1rem]">
          <Header label="Review" />
          <div className="flex md:gap-[3rem] gap-[1rem] flex-col md:flex-row pb-[1rem] ">
            <div className="md:pb-0 pb-[1.5rem] flex flex-col justify-center flex-[1] md:border-[#888888b2] md:border-r md:border-b-0 border-r-0 border-b">
              <span className="font-medium">Total Reviews</span>

              <div className="flex gap-2 mt-2 md:mt-3 items-center">
                <span className="font-semibold text-[2rem]">10.0k</span>
                <div className="px-1.5 rounded-full flex gap-1.5 items-center text-[12px] bg-[#c2ffc3b8]">
                  21% <PiChartLineUp size={12} />
                </div>
              </div>
              <span className="text-[14px] text-[#888] ">
                Growth in reviews over the years
              </span>
            </div>

            <div className="flex flex-[2] border-b md:border-b-0 border-[#888888b2] gap-[1rem] md:gap-[3rem]">
              <div className="md:pb-0 pb-[1.5rem] flex justify-center flex-col flex-1 md:border-[#888888b2] md:border-r border-r-">
                <span className="font-medium">Average Rating</span>

                <div className="flex gap-2 mt-2 md:mt-3 items-center">
                  <span className="font-semibold text-[2rem]">4.0k</span>
                  <RenderStars rating={3.5} />
                </div>
                <span className="text-[14px] text-[#888]">
                  Average rating over the years
                </span>
              </div>

              <div className="flex flex-1 md:gap-2 flex-col">
                {counts.map((count, index) => (
                  <RatingRow key={index} rating={5 - index} count={count} />
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-[1rem] md:gap-5 border-t-0 md:border-t border-[#888888b2] pt-[3rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            <ReviewCard
              userName="Edward James"
              userImage={btc}
              date="02-11-2024"
              rating={3.5}
              comment="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo perferendis eum suscipit itaque ex quod nam accusantium corrupti similique aliquam, corporis quia? Excepturi?"
              buttonLabel="Reply"
              onButtonClick={() => {
                console.log("this is a log");
              }}
              // response={{
              //   responderName: "Alex Response",
              //   responderImage: btc,
              //   responderDate: "02-11-2024",
              //   responseText:
              //     "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo.",
              // }}
            />
            <ReviewCard
              userName="Austin Jones"
              userImage={btc}
              date="05-12-2024"
              rating={5}
              comment="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo perferendis eum suscipit itaque ex quod nam accusantium corrupti similique aliquam, corporis quia? Excepturi?"
              buttonLabel="Edit"
              onButtonClick={() => {
                console.log("this is a log");
              }}
              response={{
                responderName: "Alex Response",
                responderImage: btc,
                responderDate: "02-11-2024",
                responseText:
                  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo.",
              }}
            />
            <ReviewCard
              userName="Austin Jones"
              userImage={btc}
              date="05-12-2024"
              rating={5}
              comment="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo perferendis eum suscipit itaque ex quod nam accusantium corrupti similique aliquam, corporis quia? Excepturi?"
              buttonLabel="Edit"
              onButtonClick={() => {
                console.log("this is a log");
              }}
              response={{
                responderName: "Alex Response",
                responderImage: btc,
                responderDate: "02-11-2024",
                responseText:
                  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo.",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
