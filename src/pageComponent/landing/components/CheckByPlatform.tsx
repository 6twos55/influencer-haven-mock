import Image from "next/image";
import Link from "next/link";
import instagramIcon from "../../../../public/icons-instagram.svg";
import tiktokIcon from "../../../../public/icons-tiktok.svg";
import twitterIcon from "../../../../public/icons-twitterx.svg";
import youtubeIcon from "../../../../public/icons-youtube.svg";

const CheckByPlatform = () => {
  const platforms = [
    { social: "Twitter(X)", coverImg: "./platform_twitter.jpg" },
    { social: "Youtube", coverImg: "./platform_youtube.jpg" },
    { social: "Instagram", coverImg: "./platform_instagram.jpg" },
    { social: "Tiktok", coverImg: "./platform_tiktok.jpg" },
  ];

  return (
    <section className="relative overflow-x-clip overflow-hidden">
      <div className="absolute left-0 top-2 transform -translate-x-1/2 -translate-y-1/2 w-[250px] h-[350px] sm:w-[350px] sm:h-[400px] md:w-[400px] md:h-[500px] lg:w-[450px] lg:h-[550px] bg-purple-500 dark:bg-transparent rounded-full opacity-[0.4]  blur-[256px] z-0"></div>

      <div className="my-20 md:my-28 mx-3 sm:mx-6 md:mx-12 lg:mx-16 xl:mx-[52px] z-10">
        <header className="mb-8 sm:mb-[60px] md:mb-[75px] text-center">
          <h2 className="text-[19px] sm:text-2xl md:text-[28px] lg:text-[32px] text-primary font-bold mb-[5px] md:mb-[10px]">
            Search by Platform
          </h2>
          <p className="text-[#888] dark:text-[#b2b5b8] text-[13.5px] leading-tight sm:text-base lg:text-xl">
            Influencers can be sorted to reach your target audience
          </p>
        </header>

        <section>
          <div className="flex flex-col gap-3 sm:gap-0 sm:relative rounded-lg sm:max-w-none sm:w-[574px] md:w-[674px] xl:w-[754px] h-fit sm:h-[464px] md:h-[564px] xl:h-[644px] m-auto">
            <Link
              href={"/influencers?platform=twitter"}
              className="relative w-full sm:max-w-full sm:absolute sm:top-0 sm:left-0 sm:w-[394px] md:w-[444px] xl:w-[484px] h-[240px] sm:h-[242px] md:h-[302px] xl:h-[342px] rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[0].coverImg})` }}
            >
              <span className="absolute w-fit flex gap-2 items-center px-1.5 py-1 rounded-full backdrop-blur-md bg-[#00000052] text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                <Image
                  className="w-5 h-5 object-cover rounded-full"
                  src={twitterIcon}
                  height={1000}
                  width={1000}
                  alt=""
                />
                X (twitter)
              </span>
            </Link>

            <div className="hidden sm:block absolute top-0 right-0 w-[170px] md:w-[220px] xl:w-[260px] h-[74px] md:h-[104px] xl:h-[124px] bg-primary rounded-2xl"></div>

            <Link
              href={"/influencers?platform=tiktok"}
              className="relative sm:max-w-full sm:absolute sm:top-[74px] md:top-[104px] xl:top-[124px] sm:-right-3 sm:w-[291px] md:w-[341px] xl:w-[381px] h-[240px] sm:h-[225px] md:h-[260px] xl:h-[290px] rounded-2xl sm:rounded-3xl sm:border-[10px] border-white dark:border-[#121212] bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[3].coverImg})` }}
            >
              <span className="absolute w-fit h-fit flex gap-2 items-center px-1.5 py-1 rounded-full backdrop-blur-md bg-[#00000052] bottom-3 sm:top-3 left-[42%] sm:left-4 text-white font-semibold text-base">
                <Image
                  className="w-5 h-5 object-cover rounded-full"
                  src={tiktokIcon}
                  height={100}
                  width={100}
                  alt=""
                />
                TikTok
              </span>
            </Link>

            <Link
              href={"/influencers?platform=instagram"}
              className="relative sm:max-w-full sm:absolute sm:top-[203px] md:top-[243px] xl:top-[283px] sm:right-[150px] md:right-[180px] xl:right-[205px] sm:w-[200px] md:w-[230px] xl:w-[250px] h-[240px] sm:h-[180px] md:h-[210px] xl:h-[240px] rounded-2xl sm:rounded-3xl sm:border-[10px] border-white dark:border-[#121212] sm:z-10 bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[2].coverImg})` }}
            >
              <span className="absolute w-fit flex gap-2 items-center px-1.5 py-1 rounded-full backdrop-blur-md bg-[#00000052] text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                <Image
                  className="w-5 h-5 object-cover rounded-full"
                  src={instagramIcon}
                  height={100}
                  width={100}
                  alt=""
                />
                Instagram
              </span>
            </Link>

            <Link
              href={"/influencers?platform=youtube"}
              className="relative sm:max-w-full sm:absolute sm:bottom-0 sm:left-0 sm:w-[324px] md:w-[374px] xl:w-[414px] h-[240px] sm:h-[212px] md:h-[252px] xl:h-[292px] rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url(${platforms[1].coverImg})` }}
            >
              <span className="absolute w-fit flex gap-2 items-center px-1.5 py-1 rounded-full backdrop-blur-md bg-[#00000052] text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                <Image
                  className="w-5 h-5 object-cover rounded-full"
                  src={youtubeIcon}
                  height={100}
                  width={100}
                  alt=""
                />
                YouTube
              </span>
            </Link>

            <div className="hidden sm:block absolute right-0 bottom-0 w-[240px] md:w-[290px] xl:w-[330px] h-[165px] md:h-[200px] xl:h-[230px] bg-primary rounded-2xl"></div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default CheckByPlatform;
