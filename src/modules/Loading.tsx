import Image from "next/image";
import logo from "../../public/logos/Logo Files-05.png";
import { Skeleton } from "@/components/ui/skeleton";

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
        className={`w-[100%] gap-4 grid grid-cols-1 ${
          open
            ? "md:grid-cols-2 lg:grid-cols-3"
            : "md:grid-cols-3 lg:grid-cols-4"
        }`}
      >
        {Array.from({ length: open ? 6 : 8 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-[350px] w-[100%] rounded-2xl sm:rounded-[22px]"
          />
        ))}
      </div>
    </>
  );
};

export const ChatSkeletonLoader = () => {
  const skeletons = [
    { alignRight: false, textWidth: "w-24", messageHeight: "h-16" },
    { alignRight: true, textWidth: "w-20", messageHeight: "h-12" },
    { alignRight: false, textWidth: "w-28", messageHeight: "h-20" },
    { alignRight: true, textWidth: "w-20", messageHeight: "h-12" },
    { alignRight: false, textWidth: "w-28", messageHeight: "h-20" },
  ];

  return (
    <div className="px-4 md:px-0 gap-6 w-full">
      {skeletons.map(({ alignRight, textWidth, messageHeight }, index) => (
        <div
          key={index}
          className={`flex items-start gap-4 ${
            alignRight ? "flex-row-reverse" : ""
          }`}
        >
          <Skeleton className="h-10 w-10 rounded-full flex-shrink-0" />
          <div className="flex flex-col gap-2 w-full max-w-md">
            <Skeleton
              className={`h-4 ${textWidth} ${alignRight ? "ml-auto" : ""}`}
            />
            <Skeleton className={`${messageHeight} w-full rounded-md`} />
            <Skeleton className={`h-3 w-16 ${alignRight ? "ml-auto" : ""}`} />
          </div>
        </div>
      ))}
    </div>
  );
};

export const ChatListSkeleton = () => (
  <>
    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((index) => (
      <div
        key={index}
        className="flex mb-4 items-start justify-between p-2 rounded-lg"
      >
        <div className="flex items-center">
          <Skeleton className="h-12 w-12 rounded-full mr-4" />
          <div>
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-3 w-40" />
          </div>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <Skeleton className="h-3 w-12" />
          {index % 2 === 0 && <Skeleton className="h-5 w-5 rounded-full" />}
        </div>
      </div>
    ))}
  </>
);
