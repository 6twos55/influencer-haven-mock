"use client";

import { useRef } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import FeedbackCard from "@/modules/landing/FeedbackCard";

interface Feedbacks {
  feedbacks: {
    id: number;
    name: string;
    picture: string;
    kind: string;
    feedback: string;
    rating: number;
  }[];
}

export default function FeedbackBox({ feedbacks }: Feedbacks) {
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
