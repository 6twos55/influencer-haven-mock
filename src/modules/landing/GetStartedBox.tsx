interface GetStarted {
  main: string;
  description: string;
}

export default function GetStartedBox({ main, description }: GetStarted) {
  return (
    <div className="flex flex-col gap-8 border-[3.5px] border-primary rounded-[15px] px-5 py-6 xl:h-64">
      <h2 className="text-[20px] sm:text-[22px] font-bold w-fit relative after:w-7 after:h-[4px] after:bg-primary after:absolute after:left-0 after:bottom-[-5px] after:rounded-lg">
        {main}
      </h2>
      <p className="text-[15px] sm:text-base">{description}</p>
    </div>
  );
}
