"use client";

import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import React from "react";
import { Star } from "lucide-react";
import AvatarComp from "./AvatarComp";
import Link from "next/link";

interface StarRatingProps {
  rating: number;
  onRatingChange: (rating: number) => void;
}

const StarRating: React.FC<StarRatingProps> = ({ rating, onRatingChange }) => {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRatingChange(star)}
          className="focus:outline-none"
        >
          <Star
            size={24}
            fill={star <= rating ? "#ffa72c" : "gray"}
            stroke="none"
          />
        </button>
      ))}
    </div>
  );
};

export default StarRating;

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
    "#ff6b6b",
    "#ffd166",
    "#073b4c",
    "#118ab2",
    "#06d6a0",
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
      <span className="text-[13px]">{count || "0"}</span>
    </div>
  );
}

import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
interface ReviewCardProps {
  userName: string;
  userImage: string;
  date: string;
  rating: number;
  comment?: string;
  isActive?: boolean;
  buttonLabel?: string;
  id?: string;
  onButtonClick?: () => void;
}
export function ReviewCard({
  userName,
  userImage,
  date,
  rating,
  comment,
  isActive,
  id,
  buttonLabel,
  onButtonClick,
}: ReviewCardProps) {
  const userData = useSelector((state: RootState) => state.auth);

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="snap-center flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 flex flex-col gap-2">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <AvatarComp
            avatar={userImage}
            isActive={isActive}
            className="h-[4.5rem] w-[4.5rem]"
          />
          <div className="flex flex-col gap-1">
            {/* <Link
              className="hover:underline"
              href={
                userData.id === id
                  ? { pathname: "/profile" }
                  : { pathname: `/user/${id}` }
              }
            > */}
              <span className="font-medium">{userName}</span>
            {/* </Link> */}

            <RenderStars rating={rating} />
            <span className="text-[13px] text-[#888] dark:text-[#b2b5b8]">{formattedDate}</span>
          </div>
        </div>
        {/* <Button onClick={onButtonClick} variant="ghost">
          {buttonLabel}
        </Button> */}
      </div>
      <span className="text-[13px]">{comment}</span>
    </div>
  );
}
