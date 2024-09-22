import { ReactNode } from "react";
import { FiSearch } from "react-icons/fi";

interface HowItWorks {
  number: number;
  icon: ReactNode;
  title: string;
  content: string;
}

export default function HowItWorksBox({ number, icon, title, content }: HowItWorks) {
  return (
    <div className="px-7 pb-6 pt-8 bg-gray-100 rounded-xl relative shadow-md shadow-gray-400/60">
      <p className="bg-black rounded-full w-12 h-12 flex items-center justify-center text-white text-[26px] font-medium absolute -top-5 -left-5">
        {number}
      </p>

      <span className="flex items-center gap-[6px] mb-2">
        {icon}
        <h2 className="text-2xl font-bold">{title}</h2>
      </span>
      <p>{content}</p>
    </div>
  );
}
