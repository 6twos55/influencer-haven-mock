import InputsAndSearch from "@/modules/landing/InputsAndSearch";

const TopBanner = () => {
  return (
    <section className="w-full h-[73vh] sm:h-[60vh] md:h-[70vh] lg:h-[95vh] bg-[url('/banner.png')] bg-cover bg-bottom relative pt-36 pb-10 md:pb-12 lg:pb-16 z-10">
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-0 dark:bg-opacity-80 h-full"></div>

      {/* Content */}
      <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 justify-end h-full">
        {/* Banner's main text */}
        <div className="w-[83%] sm:w-[420px] md:w-[500px] pl-4 lg:pl-8 xl:pl-16 flex flex-col gap-2">
          <h1 className="text-[#374A68] dark:text-[#E5E5FF] text-[24px] sm:text-[35px] md:text-[40px] lg:text-[80px] font-semibold py-2 leading-none">
            Shaping <span className="text-primary">Influence</span> By Design
          </h1>

          <p
            className="text-[#374A68] dark:text-[#E5E5FF] text-sm sm:text-base md:text-[18px] lg:text-[20px] font-[500] leading-6"
            style={{ letterSpacing: "0.2px" }}
          >
            Connect with social media influencers to elevate your brand with
            compelling content.
          </p>
        </div>

        {/* Search section */}
        <InputsAndSearch />
      </div>
    </section>
  );
};

export default TopBanner;
