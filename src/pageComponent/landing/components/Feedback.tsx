"use client"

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

const Feedback = ({ feedbacks }: Feedbacks) => {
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
    <section className="relative mt-24 sm:mt-32 md:mt-40 mb-10 lg:mb-12 mx-0 sm:mx-5 lg:mx-4 xl:mx-8 z-10">
      <header className="text-center mb-7 mx-1 sm:mx-0 sm:mb-10 md:mb-16 font-bold">
        <h2 className="text-[19px] sm:text-[22px] md:text-[25px] lg:text-[26px] text-primary mb-1 sm:mb-0 md:mb-1">
          Testimonials
        </h2>
        <p className="text-[20px] leading-[1.2em] sm:text-[26px] md:text-[30px] lg:text-[34px]">
          We care about your opinion
        </p>
      </header>

      <div
        className="relative lg:mx-[52px] py-16 sm:py-24 pl-3 sm:px-6 md:px-8 lg:px-8 sm:rounded-3xl"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #4f176d 0%, #9746FF 100%)",
        }}
      >
        <section
          ref={feedbackRef}
          className="flex overflow-x-auto scrollbar-hide"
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

        <div className="absolute top-4 sm:top-6 md:top-8 right-3 sm:right-6 md:right-8 flex gap-x-3">
          <button
            className="bg-[#e5e5e53c] backdrop-blur-[20px] w-7 sm:w-10 h-7 sm:h-10 flex items-center justify-center rounded-full border border-[#888] outline-none text-white"
            onClick={scrollLeft}
          >
            <BsChevronLeft />
          </button>

          <button
            className="bg-[#e5e5e53c] backdrop-blur-[20px] w-7 sm:w-10 h-7 sm:h-10 flex items-center justify-center rounded-full border border-[#888] outline-none text-white"
            onClick={scrollRight}
          >
            <BsChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Feedback;
