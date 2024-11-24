import { Button } from "@/components/ui/button";
import GetStartedBox from "@/modules/landing/GetStartedBox";
import React from "react";

const GetStarted = () => {
  return (
    <section className="relative overflow-x-clip">
      {/* Left blurry circle -- should only show in dark mode */}
      <div
        className="absolute left-0 top-1/2 transform -translate-x-[40%] sm:-translate-x-[30%] md:-translate-x-[20%] lg:-translate-x-[15%] -translate-y-64 lg:-translate-y-5 w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[400px] lg:h-[400px] bg-purple-500 rounded-full opacity-[0.89] z-0"
        style={{ filter: "blur(120px)" }}
      ></div>

      <div className="flex flex-col lg:flex-row gap-14 md:gap-16 lg:gap-16 xl:gap-[130px] my-28 sm:my-40 items-center px-2 sm:px-12 md:px-20 lg:px-10 xl:px-28 py-20 md:py-36 bg-[#E5E5FF] dark:bg-[#1F2027]">
        {/* left */}
        <div className="text-center lg:text-left z-10">
          <p className="text-xs sm:text-sm md:text-base lg:text-[17px] text-[#B464DF] mb-2 lg:mb-3">
            Get Started Today
          </p>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[35px] xl:text-[37px] font-bold w-full xl:w-[340px]">
            Our influencer marketing services
          </h2>

          <p className="text-[13.5px] sm:text-[15px] md:text-base xl:text-[17px] mt-5 lg:mt-7 mb-7 sm:mb-10">
            Unlock the potential of influencer marketing with InfluencerHaven.
            Whether you are a brand looking to make an impact or an influencer
            seeking new opportunities, we are here to make your journey a
            success.
          </p>

          <span className="flex justify-center lg:justify-start gap-2 md:gap-3">
            <Button className="text-[13px] sm:text-base">
              Join as Influencer
            </Button>
            <Button
              variant="outline"
              className="text-black dark:text-white text-[13px] sm:text-base"
            >
              Sign up
            </Button>
          </span>
        </div>

        {/* right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-[17px] z-10">
          <span className="flex flex-col gap-3 sm:gap-[17px] mt-0 lg:mt-20">
            <GetStartedBox
              main="Influencer"
              description="Connect with top influencers in your niche who engage with your content, building trust and targeted campaigns for your brand."
            />

            <GetStartedBox
              main="Services"
              description="Customized influencer services, including posts and videos, tailored to meet your unique needs and amplify your message."
            />
          </span>

          <span className="flex flex-col gap-3 sm:gap-[17px]">
            <GetStartedBox
              main="Branding"
              description="Elevate your brand from just a name to a recognizable force, endorsed by the most influential voices in your industry."
            />

            <GetStartedBox
              main="Secure Payments"
              description="Your safety is our priority. Payments are securely held until the job is done to your satisfaction, with customer reviews ensuring promoters deliver quality work."
            />
          </span>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;
