import Image from "next/image";
import logo from "../../public/logos/Logo Files-05.png";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export const Loading = () => {
  return (
    <div className="h-[80dvh] gap-5 flex flex-col items-center justify-center">
      <div className="relative">
        <div className="absolute -inset-1 bg-[#c295fcbf] overflow-hidden !rounded-full animate-pulse-glow opacity-75"></div>
        <div className="rounded-full border-[1rem] md:outline-[1.4rem] md:outline outline-[#d1aeff2b] border-[#aa6cfaa1] bg-[white] dark:bg-[#1a1a1a] p-3 relative z-10">
          <Image
            src={logo}
            height={1000}
            width={1000}
            className="w-[5rem] p-3 object-cover"
            alt={"loading"}
            priority
          />
        </div>
      </div>
      <div className="flex gap-2">Loading ...</div>
    </div>
  );
};

export const PackageLoading = ({ open }: { open?: boolean }) => {
  return (
    <>
      <div
        className={`w-[100%] gap-3 grid grid-cols-1 ${
          open
            ? "lg:gap-3 md:grid-cols-2 lg:grid-cols-3"
            : "lg:gap-4 md:grid-cols-3 lg:grid-cols-4"
        }`}
      >
        {Array.from({ length: open ? 6 : 8 }).map((_, index) => (
          <Skeleton
            key={index}
            height={350}
            width={300}
            baseColor="#e8e8e8ac"
            highlightColor="#8b8b8bac"
            borderRadius={20}
          />
        ))}
      </div>
    </>
  );
};
