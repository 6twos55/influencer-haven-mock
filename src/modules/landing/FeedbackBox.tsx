"use client";

import { useRef } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import FeedbackCard from "@/modules/FeedbackCard";

export default function FaqBox() {
  const feedbackRef = useRef<HTMLElement | null>(null);

  const scrollLeft = () => {
    feedbackRef.current!.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    feedbackRef.current!.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  const feedbacks = [
    {
      id: 1,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
      rating: 5,
    },
    {
      id: 2,
      name: "Jason Duches",
      picture: "/feedbackman.png",
      kind: "Influencer",
      feedback:
        "InfluenceHaven has opened doors to amazing opportunities with brands that truly resonate with my audience. It's been a game-changer for my career.",
      rating: 4,
    },
    {
      id: 3,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
      rating: 5,
    },
    {
      id: 4,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
      rating: 5,
    },
  ];

  return (
    <div
      className="relative lg:mx-[52px] py-16 sm:py-24 md:py-32 pl-3 sm:px-6 md:px-8 lg:px-8 sm:rounded-3xl"
      style={{
        backgroundImage: "linear-gradient(to bottom, #DA95FF 0%, #9746FF 100%)",
      }}
    >
      <section
        ref={feedbackRef}
        className="flex overflow-x-auto scrollbar-hide mr-3 sm:ml-[25px]"
      >
        {feedbacks.map((feedback) => (
          <FeedbackCard
            key={feedback.id}
            picture={feedback.picture}
            name={feedback.name}
            kind={feedback.kind}
            feedback={feedback.feedback}
            rating={feedback.rating}
          />
        ))}
      </section>

      <button
        className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-[rgba(229,229,229,0.6)] md:bg-[#F9F9F9] w-9 sm:w-10 h-9 sm:h-10 flex items-center justify-center rounded-full border border-gray-500 outline-none text-black"
        onClick={scrollLeft}
      >
        <BsChevronLeft />
      </button>

      <button
        className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-[rgba(229,229,229,0.6)] md:bg-[#F9F9F9] w-9 sm:w-10 h-9 sm:h-10 flex items-center justify-center rounded-full border border-gray-500 outline-none text-black"
        onClick={scrollRight}
      >
        <BsChevronRight />
      </button>
    </div>
  );
}
