import { ReactNode } from "react";

interface Features {
  icon: ReactNode;
  title: string;
  body: string;
}

export default function FeaturesBox({ icon, title, body }: Features) {
  return (
    <div className="flex flex-col justify-center gap-2 py-5 px-8 pb-8 rounded-xl border-b-4 border-primary shadow-md shadow-gray-400/80 bg-[#f5f5f5]">
      {icon}

      <span className="flex flex-col gap-[8px] lg:gap-[6px]">
        <h2 className="text-xl md:text-[22px] lg:text-[26px] font-bold">{title}</h2>
        <p className="text-sm sm:text-base">{body}</p>
      </span>
    </div>
  );
}
