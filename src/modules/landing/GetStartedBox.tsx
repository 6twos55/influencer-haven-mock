interface GetStarted {
  main: string;
  description: string;
}

export default function GetStartedBox({ main, description }: GetStarted) {
  return (
    <div className="flex flex-col gap-3 sm:gap-8 border-[3.5px] border-primary rounded-[15px] px-3 sm:px-5 py-3 sm:py-6 sm:h-64 transition-transform duration-200 sm:hover:scale-105">
      <h2 className="text-[18px] sm:text-[22px] font-bold w-fit relative after:w-7 after:h-[3px] sm:after:h-[4px] after:bg-primary after:absolute after:left-0 after:bottom-[-2px] sm:after:bottom-[-5px] after:rounded-lg">
        {main}
      </h2>
      <p className="text-sm sm:text-base">{description}</p>
    </div>
  );
}
