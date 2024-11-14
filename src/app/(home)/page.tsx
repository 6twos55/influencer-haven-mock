import Button from "@/modules/Button";
import GetStartedBox from "@/modules/landing/GetStartedBox";
import InputsAndSearch from "@/modules/landing/InputsAndSearch";
import ProductCard from "@/modules/landing/ProductCard";
import { FaYoutube } from "react-icons/fa";
import { BsArrowRight, BsChatTextFill } from "react-icons/bs";
import { BiLogoFacebookSquare } from "react-icons/bi";
import AccordionTiles from "@/modules/AccordionTiles";

import FeaturesBox from "@/modules/landing/FeaturesBox";
import HowItWorks from "@/modules/landing/HowItWorks";
import { GiPadlock, GiWallet } from "react-icons/gi";
import { RiVerifiedBadgeFill } from "react-icons/ri";
import { AiFillTikTok } from "react-icons/ai";
import { FaSquareInstagram, FaSquareXTwitter } from "react-icons/fa6";
import Image from "next/image";

import handOnLaptop from "../../../public/handonlaptop.png";

import { Raleway } from "next/font/google";
import FaqBox from "@/modules/landing/FaqBox";
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
});

export default function Home() {
  // demo data
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      username: "@alex_bum",
      coverImg: "/twogirlsselfie.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareInstagram />, <FaYoutube />],
      price: 500,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 5.0,
    },
    {
      id: 2,
      name: "Felicia Hunter",
      username: "@feliciahunter",
      coverImg: "/blonderedshirt.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareXTwitter />, <FaSquareInstagram />],
      price: 200,
      market: "Music & Fashion",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.6,
    },
    {
      id: 3,
      name: "Jasmine Harry",
      username: "@jasmine_harry",
      coverImg: "/blonderedshirt.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<BiLogoFacebookSquare />],
      price: 50,
      market: "Culture & Lifestyle",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 3.9,
    },
    {
      id: 4,
      name: "Che Williams",
      username: "@che_willi",
      coverImg: "/twogirlsselfie.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<FaSquareInstagram />, <AiFillTikTok />],
      price: 450,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 5.0,
    },
    {
      id: 5,
      name: "Alex Bumgarner",
      username: "Los Angeles CA, US",
      coverImg: "/blonderedshirt.png",
      // eslint-disable-next-line react/jsx-key
      socials: [<AiFillTikTok />, <BiLogoFacebookSquare />],
      price: 350,
      market: "Crypto, Art & Technology",
      description:
        "I like to post videos on tiktok that are either about new things or the other that I don't care about and neither should you.",
      stars: 4.5,
    },
  ];
  const platforms = [
    { social: "Twitter", coverImg: "/whitehatlady.png" },
    { social: "Youtube", coverImg: "/headsetman.png" },
    { social: "Instagram", coverImg: "/whitehatlady.png" },
    { social: "Tiktok", coverImg: "/redshirtlady.png" },
  ];
  const features = [
    {
      icon: <GiWallet />,
      title: "No upfront Cost",
      body: "Search for influencer for free, No subscription, contracts or fees",
    },
    {
      icon: <RiVerifiedBadgeFill />,
      title: "Verified Creators",
      body: "Every creator is verified by us. Always receive high quality content.",
    },
    {
      icon: <BsChatTextFill />,
      title: "Live chat",
      body: "Reach out to influencers and stay in touch throughtout the whole transaction",
    },
    {
      icon: <GiPadlock />,
      title: "Safe Checkout",
      body: "Your money is held with us untill you approve the creator’s work.",
    },
  ];

  return (
    <main className={`${raleway.className}`}>
      {/* Top banner section */}
      <section className="w-full h-[75vh] sm:h-[60vh] md:h-[70vh] lg:h-[95vh] bg-[url('/banner.png')] bg-cover bg-bottom relative pt-36 pb-10 md:pb-12 lg:pb-16 z-10">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 h-full"></div>

        {/* Content */}
        <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 justify-end h-full">
          {/* Banner's main text */}
          <div className="w-[83%] sm:w-[420px] md:w-[500px] pl-4 lg:pl-8 xl:pl-16 flex flex-col gap-2">
            <h1 className="text-[#374A68] text-[24px] sm:text-[35px] md:text-[40px] lg:text-[80px] font-semibold py-2 leading-none">
              Shaping <span className="text-primary">Influence</span> By Design
            </h1>

            <p
              className="text-[#374A68] text-sm sm:text-base md:text-[18px] lg:text-[20px] font-[500] leading-6"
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

      {/* Intro section */}
      <section className="relative overflow-x-clip">
        <div className="text-center px-1 sm:px-0 py-[100px] sm:py-[125px] md:py-[150px] lg:py-[170px]">
          <h1 className="text-primary font-[700] leading-none text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] mb-[10px]">
            Find an Influencer for your brand
          </h1>

          <span>
            <p className="text-[14px] sm:text-sm md:text-base lg:text-[18.5px] leading-none text-[#374A68]">
              Reach out to all kinds of influencers across all platforms
            </p>
            <hr className="h-[1.5px] bg-[#A7A7A7] w-[28%] m-auto mt-4 sm:mt-6 md:mt-7 lg:mt-7" />
          </span>
        </div>

        {/* Right blurry circle */}
        <div
          className="absolute right-0 top-1/2 transform translate-x-[70%] lg:translate-x-[60%] xl:translate-x-[50%] -translate-y-1/2 w-[300px] h-[300px] md:w-[390px] md:h-[390px] lg:w-[420px] lg:h-[420px] xl:w-[490px] xl:h-[490px] bg-purple-500 rounded-full filter opacity-[0.89] z-0"
          style={{ filter: "blur(130px)" }}
        ></div>
      </section>

      {/* Influencer section */}
      <section className="flex flex-col ml-2 sm:ml-5 md:ml-10 lg:ml-[52px]">
        {/* Social Media Influencers */}
        <div>
          <header className="mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-[17.5px] sm:text-[22px] md:text-[25px] lg:text-[28px] font-bold">
              Social Media Influencers
            </h2>
          </header>

          {/* Cards */}
          <div className="relative z-10 flex flex-col gap-9 sm:gap-14 md:gap-16">
            <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
              {popularCards.map((card) => (
                <ProductCard
                  key={card.id}
                  name={card.name}
                  username={card.username}
                  coverImg={card.coverImg}
                  socials={card.socials}
                  price={card.price}
                  market={card.market}
                  description={card.description}
                  stars={card.stars}
                />
              ))}
            </section>

            <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
              {popularCards.map((card) => (
                <ProductCard
                  key={card.id}
                  name={card.name}
                  username={card.username}
                  coverImg={card.coverImg}
                  socials={card.socials}
                  price={card.price}
                  market={card.market}
                  description={card.description}
                  stars={card.stars}
                />
              ))}
            </section>
          </div>

          {/* Bottom button */}
          <div className="mr-2 sm:mr-0 mt-14 sm:mt-20 md:mt-24 flex justify-center">
            <button className="py-3 sm:py-4 px-6 sm:px-14 md:px-20 border-2 font-semibold border-primary rounded-2xl flex gap-2 sm:gap-3 items-center">
              <span className="text-[13px] sm:text-[15px] md:text-base">
                Search all influencers
              </span>
              <BsArrowRight className="text-xl" />
            </button>
          </div>
        </div>
      </section>

      {/* Get Started section */}
      <section className="relative overflow-x-clip">
        {/* Left blurry circle -- should only show in dark mode */}
        <div
          className="absolute left-0 top-1/2 transform -translate-x-[40%] sm:-translate-x-[30%] md:-translate-x-[20%] lg:-translate-x-[15%] -translate-y-64 lg:-translate-y-5
             w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[400px] lg:h-[400px]
             bg-purple-500 rounded-full opacity-[0.89] z-0"
          style={{ filter: "blur(120px)" }}
        ></div>

        {/*  */}
        <div className="flex flex-col lg:flex-row lg:gap-[100px] md:gap-16 gap-14 my-28 sm:my-40 items-center px-3 sm:px-12 md:px-20 lg:px-14 xl:px-32  py-20 md:py-36 bg-[#E5E5FF]">
          {/* left */}
          <div className="text-center lg:text-left z-10">
            <p className="text-sm md:text-[17px] lg:text-base text-[#B464DF] mb-2">
              Get Started Today
            </p>
            <h2 className="text-xl leading-[22px] sm:text-4xl font-bold">
              Our influencer marketing services
            </h2>
            <p className="text-sm sm:text-base mt-5 mb-7 sm:mb-10">
              Unlock the potential of influencer marketing with InfluencerHaven.
              Whether you are a brand looking to make an impact or an influencer
              seeking new opportunities, we are here to make your journey a
              success.
            </p>

            <span className="flex justify-center lg:justify-start gap-2 md:gap-3">
              <Button>Join as Influencer</Button>
              <Button variant="outline" color="black">
                Sign up
              </Button>
            </span>
          </div>

          {/* right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-[17px]">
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

      {/* How it Works section */}
      <section className="my-28 sm:my-32 lg:my-[225px] mx-4 sm:mx-12 md:mx-20 xl:mx-32 flex flex-col lg:flex-row gap-10 lg:gap-14 xl:gap-20">
        <Image
          src={handOnLaptop}
          alt="Hand on laptop image"
          quality={100}
          className="object-contain w-full lg:w-[470px] max-w-md lg:max-w-none xl:w-[510px]"
        />

        <div className="flex flex-col gap-[40px] sm:gap-[60px] lg:gap-[80px] w-full mt-4 md:mt-7">
          <span>
            <h2 className="font-bold text-[19px] sm:text-2xl md:text-[27px] xl:text-[30px] text-primary mb-1">
              How it works
            </h2>
            <p className="text-gray-400 text-sm md:text-base lg:text-[17px] xl:text-lg">
              Step by step on how to use Influencer Haven
            </p>
          </span>

          <HowItWorks />
        </div>
      </section>

      {/* Middle banner section */}
      <section className="relative z-10 mx-0 sm:mx-8 md:mx-10 lg:mx-14 xl:mx-32 px-4 sm:px-10 md:px-12 xl:px-14 pt-16 md:pt-24 xl:pt-32 pb-16 sm:pb-24 md:pb-36 xl:pb-48 bg-[url('/middlebanner.png')] bg-cover bg-center rounded-none sm:rounded-[30px]">
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-40 h-full rounded-none sm:rounded-[30px]"></div>

        <div className="relative flex flex-col gap-8 h-full text-white">
          <h1 className="text-lg leading-snug sm:text-[22px] md:text-[28px] font-bold w-full lg:w-[55%]">
            Let influencers do the storytelling for your marketing campaign
          </h1>
          <Button variant="outline">Sign up now</Button>
        </div>
      </section>

      {/* Check by Platform section */}
      <section className="relative overflow-x-clip">
        {/* Left blurry circle */}
        <div
          className="absolute left-0 top-2 transform -translate-x-1/2 -translate-y-1/2 
             w-[250px] h-[350px] sm:w-[350px] sm:h-[400px] md:w-[400px] md:h-[500px] lg:w-[450px] lg:h-[550px] 
             bg-purple-500 rounded-full opacity-[0.89] z-0"
          style={{ filter: "blur(130px)" }}
        ></div>

        <div className="my-28 sm:my-32 md:my-36 lg:my-48 mx-3 sm:mx-6 md:mx-12 lg:mx-16 xl:mx-[52px] z-10">
          <header className="mb-8 sm:mb-[75px] text-center">
            <h2 className="text-[19px] sm:text-2xl md:text-[28px] lg:text-[32px] text-primary font-bold mb-[5px] md:mb-[10px]">
              Check by Platform
            </h2>
            <p className="text-gray-500 text-[13.5px] leading-tight sm:text-base lg:text-xl">
              Sort our popular influencers by social media platform
            </p>
          </header>

          {/* Cards */}
          <section>
            <div className="flex flex-col gap-3 sm:gap-0 sm:relative rounded-lg max-w-[350px] sm:max-w-none sm:w-[574px] md:w-[674px] xl:w-[754px] h-fit sm:h-[464px] md:h-[564px] xl:h-[644px] m-auto">
              {/* Top Left Image */}
              <div
                className="relative sm:max-w-full sm:absolute sm:top-0 sm:left-0 sm:w-[394px] md:w-[444px] xl:w-[484px] h-[240px] md:h-[302px] xl:h-[342px] bg-blue-300 rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: `url(${platforms[0].coverImg})` }}
              >
                <span className="absolute text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                  Twitter
                </span>
              </div>

              {/* Top Right Purple Box */}
              <div className="hidden sm:block absolute top-0 right-0 w-[170px] md:w-[220px] xl:w-[260px] h-[74px] md:h-[104px] xl:h-[124px] bg-primary rounded-2xl"></div>

              {/* Middle Right Image */}
              <div
                className="relative sm:max-w-full sm:absolute sm:top-[74px] md:top-[104px] xl:top-[124px] sm:-right-3 sm:w-[291px] md:w-[341px] xl:w-[381px] h-[240px] sm:h-[225px] md:h-[260px] xl:h-[290px] bg-blue-400 rounded-2xl sm:rounded-3xl sm:border-[10px] border-white bg-cover bg-center"
                style={{ backgroundImage: `url(${platforms[3].coverImg})` }}
              >
                <span className="absolute bottom-3 sm:top-3 left-[42%] sm:left-4 text-white font-semibold text-base">
                  YouTube
                </span>
              </div>

              {/* Center Image */}
              <div
                className="relative sm:max-w-full sm:absolute sm:top-[203px] md:top-[243px] xl:top-[283px] sm:right-[150px] md:right-[180px] xl:right-[205px] sm:w-[200px] md:w-[230px] xl:w-[250px] h-[240px] sm:h-[180px] md:h-[210px] xl:h-[240px] bg-blue-200 rounded-2xl sm:rounded-3xl sm:border-[10px] border-white sm:z-10 bg-cover bg-center"
                style={{ backgroundImage: `url(${platforms[2].coverImg})` }}
              >
                <span className="absolute text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                  YouTube
                </span>
              </div>

              {/* Bottom Left Image */}
              <div
                className="relative sm:max-w-full sm:absolute sm:bottom-0 sm:left-0 sm:w-[324px] md:w-[374px] xl:w-[414px] h-[240px] sm:h-[202px] md:h-[252px] xl:h-[292px] bg-blue-500 rounded-2xl bg-cover bg-center"
                style={{ backgroundImage: `url(${platforms[1].coverImg})` }}
              >
                <span className="absolute text-white font-semibold bottom-3 left-[42%] sm:left-3 text-base">
                  YouTube
                </span>
              </div>

              {/* Bottom Right Purple Box */}
              <div className="hidden sm:block absolute right-0 bottom-0 w-[240px] md:w-[290px] xl:w-[330px] h-[165px] md:h-[200px] xl:h-[230px] bg-primary rounded-2xl"></div>
            </div>
          </section>
        </div>
      </section>

      {/* Features section */}
      <section className="my-28 sm:my-32 md:my-36 lg:my-64 mx-4 sm:mx-8 md:mx-14 xl:mx-32 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 lg:gap-10 xl:gap-14">
        {features.map((feature, index) => (
          <FeaturesBox
            key={index}
            icon={feature.icon}
            title={feature.title}
            body={feature.body}
          />
        ))}
      </section>

      {/* Customer Feedback section */}
      <section className="relative my-24 sm:my-32 md:my-40 mx-0 sm:mx-5 lg:mx-4 xl:mx-8 z-10">
        <header className="text-center mb-7 mx-1 sm:mx-0 sm:mb-10 md:mb-16 font-bold">
          <h2 className="text-[19px] sm:text-[22px] md:text-[25px] lg:text-[26px] text-primary mb-1 sm:mb-0 md:mb-1">
            Testimonials
          </h2>
          <p className="text-[20px] leading-[1.2em] sm:text-[26px] md:text-[30px] lg:text-[34px]">
            We care about your opinion
          </p>
        </header>

        <FaqBox />
      </section>

      {/* FAQ section */}
      <section className="relative overflow-x-clip">
        {/* right blurry circle */}
        <div
          className="absolute right-0 -top-7 transform translate-x-1/3 -translate-y-1/2 
             w-[250px] h-[250px] sm:w-[300px] sm:h-[350px] md:w-[400px] md:h-[400px] lg:w-[450px] lg:h-[450px] 
             bg-purple-500 rounded-full opacity-[0.89]"
          style={{ filter: "blur(130px)" }}
        ></div>

        <div className="mt-28 sm:mt-32 md:mt-48 mb-20 sm:mb-24 md:mb-32 sm:px-6 md:px-10 lg:px-24 w-full flex flex-col">
          <span className="mb-10 sm:mb-16">
            <h1 className="text-primary leading-tight text-center text-xl sm:text-2xl md:text-4xl font-bold px-1">
              Frequently Asked Questions
            </h1>
            <hr className="h-[1.5px] bg-[#A7A7A7] w-[40%] md:w-[17%] m-auto mt-3 sm:mt-4 md:mt-5" />
          </span>

          <div className="w-full sm:w-auto px-3 sm:px-0">
            <AccordionTiles />
          </div>
        </div>
      </section>

      {/* Sign up button */}
      <section className="relative overflow-x-clip">
        {/* bottom blurry circle */}
        <div
          className="absolute left-1/2 -bottom-40 transform -translate-x-1/2 translate-y-[45%] sm:translate-y-[65%] 
             w-[500px] h-[400px] sm:w-[700px] sm:h-[600px] md:w-[800px] md:h-[700px] lg:w-[900px] lg:h-[800px] 
             bg-purple-500 rounded-full opacity-[0.89] z-0"
          style={{ filter: "blur(240px)" }}
        ></div>

        <div className="mr-2 sm:mr-0  pb-20 sm:pb-24 md:pb-40 flex justify-center">
          <button className="py-3 sm:py-4 px-6 sm:px-14 md:px-20 border-2 font-bold border-primary rounded-2xl text-[13px] sm:text-[15px] md:text-lg lg:text-xl z-10">
            Sign up
          </button>
        </div>
      </section>
    </main>
  );
}
