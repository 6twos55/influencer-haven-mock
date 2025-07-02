import Image from "next/image";

interface Features {
  features: {
    icon: string;
    title: string;
    body: string;
  }[];
}

const Features = ({ features }: Features) => {
  return (
    <section className="my-10 sm:my-20 md:my-24 lg:my-28 mx-4 sm:mx-8 md:mx-14 xl:mx-32 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 lg:gap-10 xl:gap-14">
      {features.map((feature, index) => (
        <div key={index} className="flex flex-col-reverse lg:flex-row lg:items-center justify-between rounded-2xl border-b-4 border-primary shadow-sm hover:shadow-md shadow-gray-400/80 hover:shadow-gray-400/80 dark:shadow-none bg-[#f5f5f5] dark:bg-[#13141E] p-4">
          <span className="w-full lg:w-[60%] flex flex-col gap-2 md:gap-4 lg:gap-6 py-2 md:py-4 lg:py-8 pl-4 lg:pl-5 xl:pl-8 pr-0 ">
            <h2 className="text-lg md:text-xl lg:text-2xl font-bold">
              {feature.title}
            </h2>
            <p className="text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {feature.body}
            </p>
          </span>

          <Image
            src={feature.icon}
            width={100}
            height={100}
            alt="Feature icon"
            className="mb-3 md:mb-4 lg:mt-0 px-4 h-24 w-24 sm:h-28 sm:w-28 md:h-36 md:w-36 lg:h-44 lg:w-44 flex-shrink-0"
          />
        </div>
      ))}
    </section>
  );
};

export default Features;
