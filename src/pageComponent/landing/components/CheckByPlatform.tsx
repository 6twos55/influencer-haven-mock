import Link from "next/link";

interface Platforms {
  platforms: {
    social: string;
    coverImg: string;
  }[];
}

const CheckByPlatform = ({ platforms }: Platforms) => {
  return (
    <section className="relative overflow-x-clip">
      {/* Left blurry circle */}
      <div
        className="absolute left-0 top-2 transform -translate-x-1/2 -translate-y-1/2 w-[250px] h-[350px] sm:w-[350px] sm:h-[400px] md:w-[400px] md:h-[500px] lg:w-[450px] lg:h-[550px] bg-purple-500 rounded-full opacity-[0.89] z-0"
        style={{ filter: "blur(130px)" }}
      ></div>

      <div className="my-28 sm:my-32 md:my-36 lg:my-48 mx-3 sm:mx-6 md:mx-12 lg:mx-16 xl:mx-[52px] z-10">
        <header className="mb-8 sm:mb-[75px] text-center">
          <h2 className="text-[19px] sm:text-2xl md:text-[28px] lg:text-[32px] text-primary font-bold mb-[5px] md:mb-[10px]">
            Check by Platform
          </h2>
          <p className="text-gray-500 dark:text-[#A7A7A7] text-[13.5px] leading-tight sm:text-base lg:text-xl">
            Sort our popular influencers by social media platform
          </p>
        </header>

        {/* Cards */}
        <section>
          <div className="flex flex-col gap-3 sm:gap-0 sm:relative rounded-lg max-w-[350px] sm:max-w-none sm:w-[574px] md:w-[674px] xl:w-[754px] h-fit sm:h-[464px] md:h-[564px] xl:h-[644px] m-auto">
            {/* Top Left Image */}
            <Link
              href={"/influencers/twitter"}
              className="relative sm:max-w-full sm:absolute sm:top-0 sm:left-0 sm:w-[394px] md:w-[444px] xl:w-[484px] h-[240px] md:h-[302px] xl:h-[342px] rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[0].coverImg})` }}
            >
              <span className="absolute text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                Twitter
              </span>
            </Link>

            {/* Top Right Purple Box */}
            <div className="hidden sm:block absolute top-0 right-0 w-[170px] md:w-[220px] xl:w-[260px] h-[74px] md:h-[104px] xl:h-[124px] bg-primary rounded-2xl"></div>

            {/* Middle Right Image */}
            <Link
              href={"/influencers/instagram"}
              className="relative sm:max-w-full sm:absolute sm:top-[74px] md:top-[104px] xl:top-[124px] sm:-right-3 sm:w-[291px] md:w-[341px] xl:w-[381px] h-[240px] sm:h-[225px] md:h-[260px] xl:h-[290px] rounded-2xl sm:rounded-3xl sm:border-[10px] border-white dark:border-[#121212] bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[3].coverImg})` }}
            >
              <span className="absolute bottom-3 sm:top-3 left-[42%] sm:left-4 text-white font-semibold text-base">
                Instagram
              </span>
            </Link>

            {/* Center Image */}
            <Link
              href={"/influencers/tiktok"}
              className="relative sm:max-w-full sm:absolute sm:top-[203px] md:top-[243px] xl:top-[283px] sm:right-[150px] md:right-[180px] xl:right-[205px] sm:w-[200px] md:w-[230px] xl:w-[250px] h-[240px] sm:h-[180px] md:h-[210px] xl:h-[240px] rounded-2xl sm:rounded-3xl sm:border-[10px] border-white dark:border-[#121212] sm:z-10 bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[2].coverImg})` }}
            >
              <span className="absolute text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                TikTok
              </span>
            </Link>

            {/* Bottom Left Image */}
            <Link
              href={"/influencers/youtube"}
              className="relative sm:max-w-full sm:absolute sm:bottom-0 sm:left-0 sm:w-[324px] md:w-[374px] xl:w-[414px] h-[240px] sm:h-[202px] md:h-[252px] xl:h-[292px] rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[1].coverImg})` }}
            >
              <span className="absolute text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                YouTube
              </span>
            </Link>

            {/* Bottom Right Purple Box */}
            <div className="hidden sm:block absolute right-0 bottom-0 w-[240px] md:w-[290px] xl:w-[330px] h-[165px] md:h-[200px] xl:h-[230px] bg-primary rounded-2xl"></div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default CheckByPlatform;
