import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const GetStarted = () => {
  const getStartedList = [
    {
      main: "Influencers",
      description:
        "Partner with top influencers to create engaging content, building trust and delivering targeted campaigns for your brand.",
    },
    {
      main: "Services",
      description:
        "Customized influencer services, including posts and videos, tailored to meet your unique needs and amplify your message.",
    },
    {
      main: "Branding",
      description:
        "Elevate your brand from just a name to a recognizable force, endorsed by the most influential voices in your industry.",
    },
    {
      main: "Secure Payments",
      description:
        "Your safety is our priority. Payments are securely held until the job is done to your satisfaction, with customer reviews ensuring promoters deliver quality work.",
    },
  ];
  return (
    <section className="relative overflow-x-clip overflow-hidden">
      <div className="absolute left-0 top-1/2 blur-[160px] transform -translate-x-[40%] sm:-translate-x-[30%] md:-translate-x-[20%] lg:-translate-x-[15%] -translate-y-64 lg:-translate-y-5 w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[400px] lg:h-[400px] bg-purple-500 rounded-full opacity-[0.4] z-0"></div>

      <div className="flex flex-col lg:flex-row gap-14 md:gap-16 lg:gap-16 xl:gap-[130px] mt-20 sm:mt-28 items-center px-2 sm:px-12 md:px-20 lg:px-10 xl:px-28 py-20 md:py-36 bg-[#E5E5FF] dark:bg-[#1F2027]">
        <div className="text-center lg:text-left z-10">
          <p className="text-xs sm:text-sm md:text-base lg:text-[17px] text-[#B464DF] mb-2 lg:mb-3">
            Get Started Today
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[35px] xl:text-[37px] font-bold w-full xl:w-[340px]">
            Our influencer marketing services
          </h2>

          <p className="text-[13.5px] sm:text-[15px] md:text-base xl:text-[17px] dark:text-gray-300 mt-5 lg:mt-7 mb-7 sm:mb-10">
            Unlock the potential of influencer marketing with Influencer Haven.
            Whether you are a brand looking to make an impact or an influencer
            seeking new opportunities, we are here to make your journey a
            success.
          </p>

          <span className="flex justify-center lg:justify-start gap-2 md:gap-3">
            <Button className="text-[13px] sm:text-base">
              <Link href={"/signup"}>Create an account</Link>
            </Button>
            <Button
              variant="outline"
              className="text-black dark:text-white text-[13px] sm:text-base"
            >
              <Link href={"/signin"}>Login</Link>
            </Button>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-[17px] z-10">
          <span className="flex flex-col gap-3 sm:gap-[17px] mt-0 lg:mt-20">
            {getStartedList.slice(0, 2).map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 sm:gap-8 border-[3.5px] border-primary rounded-[15px] px-3 sm:px-5 py-3 sm:py-6 sm:h-60 xl:h-64 transition-transform duration-200 sm:hover:scale-105"
              >
                <h2 className="text-[16px] sm:text-[22px] md:text-[20px] xl:text-[22px] font-bold w-fit relative after:w-7 after:h-[3px] sm:after:h-[4px] after:bg-primary after:absolute after:left-0 after:bottom-[-2px] sm:after:bottom-[-5px] after:rounded-lg">
                  {item.main}
                </h2>
                <p className="text-[13.5px] sm:text-sm md:text-[15px] xl:text-base dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            ))}
          </span>

          <span className="flex flex-col gap-3 sm:gap-[17px]">
             {getStartedList.slice(2, 4).map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 sm:gap-8 border-[3.5px] border-primary rounded-[15px] px-3 sm:px-5 py-3 sm:py-6 sm:h-60 xl:h-64 transition-transform duration-200 sm:hover:scale-105"
              >
                <h2 className="text-[16px] sm:text-[22px] md:text-[20px] xl:text-[22px] font-bold w-fit relative after:w-7 after:h-[3px] sm:after:h-[4px] after:bg-primary after:absolute after:left-0 after:bottom-[-2px] sm:after:bottom-[-5px] after:rounded-lg">
                  {item.main}
                </h2>
                <p className="text-[13.5px] sm:text-sm md:text-[15px] xl:text-base dark:text-gray-300">
                  {item.description}
                </p>
              </div>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;
