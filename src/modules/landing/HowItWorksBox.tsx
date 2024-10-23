import { ReactNode } from "react";

interface HowItWorks {
  number: number;
  icon: ReactNode;
  title: string;
  content: string;
}

export default function HowItWorksBox({ number, icon, title, content }: HowItWorks) {
  return (
    <div className="px-4 sm:px-7 pb-5 sm:pb-6 pt-6 sm:pt-8 bg-gray-100 rounded-xl relative shadow-md shadow-gray-400/60">

      <p className="bg-black rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-white text-[18px] sm:text-[22px] md:text-[26px] font-medium absolute -top-4 -left-4 sm:-top-5 sm:-left-5">
        {number}
      </p>

      <span className="flex items-center gap-[6px] mb-2">
        {icon}
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-[26px] xl:text-[28px] font-bold">
          {title}
        </h2>
      </span>

      <p className="text-sm sm:text-base md:text-lg lg:text-[18px] xl:text-[20px]">
        {content}
      </p>
    </div>
  );
}

