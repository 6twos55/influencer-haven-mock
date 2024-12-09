"use client";

import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import Image, { StaticImageData } from "next/image";
import { Button } from "@/components/ui/button";

export function RenderStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  const emptyStars = Math.floor(5 - rating);

  return (
    <div className="flex items-center gap-1">
      {Array(fullStars)
        .fill(0)
        .map((_, index) => (
          <FaStar color="#ffa72c" key={`full-star-${index}`} />
        ))}

      {hasHalfStar && <FaStarHalfAlt color="#ffa72c" />}

      {Array(emptyStars)
        .fill(0)
        .map((_, index) => (
          <FaStar color="#888" key={`empty-star-${index}`} />
        ))}
    </div>
  );
}

type RatingRowProps = {
  rating: number;
  count: string;
};

export function RatingRow({ rating, count }: RatingRowProps) {
  const progressBarColors = [
    "#fcb3b3",
    "#d0fff6",
    "#f6d0ff",
    "#d0e5ff",
    "#cfffd0",
  ];
  const progressBarColor = progressBarColors[rating - 1];

  const flexValue = rating / 5;

  return (
    <div className="flex items-center gap-2">
      <FaStar color="#888" size={10} />
      <span className="text-[13px]">{rating}</span>
      <div
        className="py-[2px] rounded-full"
        style={{
          backgroundColor: progressBarColor,
          flex: flexValue,
        }}
      ></div>{" "}
      <span className="text-[13px]">{count}</span>
    </div>
  );
}

interface ReviewCardProps {
  userName: string;
  userImage: StaticImageData;
  date: string;
  rating: number;
  comment?: string;
  buttonLabel: string;
  onButtonClick: () => void;
  response?: {
    responderName: string;
    responderImage: StaticImageData;
    responderDate: string;
    responseText: string;
  };
}
export function ReviewCard({
  userName,
  userImage,
  date,
  rating,
  comment,
  buttonLabel,
  onButtonClick,
  response,
}: ReviewCardProps) {
  return (
    <div className="snap-center flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Image
            src={userImage}
            height={1000}
            width={1000}
            className="h-[4.5rem] w-[4.5rem] object-cover rounded-lg"
            alt=""
          />
          <div className="flex flex-col gap-1">
            <span className="font-medium">{userName}</span>
            <RenderStars rating={rating} />
            <span className="text-[13px] text-[#888]">{date}</span>
          </div>
        </div>
        <Button onClick={onButtonClick} variant="ghost">
          {buttonLabel}
        </Button>
      </div>
      <span className="text-[13px]">{comment}</span>

      {response && (
        <div className="flex pl-[3.5rem] mt-3 flex-col bg-[#fff] dark:bg-[#121212] relative gap-2">
          <div className="border-b rounded-bl-xl border-[#888888b2] border-l w-[50px] h-[30px] absolute top-0 left-[2rem]"></div>
          <div className="flex items-center z-[2] pl-3 bg-[#fff] dark:bg-[#121212] gap-2">
            <Image
              src={response.responderImage}
              height={1000}
              width={1000}
              className="h-[2.5rem] w-[2.5rem] object-cover rounded-lg"
              alt=""
            />
            <div className="flex flex-col">
              <span className="font-medium">{response.responderName}</span>
              <span className="text-[13px] text-[#888]">
                {response.responderDate}
              </span>
            </div>
          </div>
          <span className="text-[13px]">{response.responseText}</span>
        </div>
      )}
    </div>
  );
}
