import Button from "@/modules/Button";
import GetStartedBox from "@/modules/landing/GetStartedBox";
import HowItWorksBox from "@/modules/landing/HowItWorksBox";
import InputsAndSearch from "@/modules/landing/InputsAndSearch";
import ProductCard from "@/modules/landing/ProductCard";
import { FaRegStar } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { BsChevronRight } from "react-icons/bs";
import { BiWallet } from "react-icons/bi";
import AccordionTiles from "@/modules/AccordionTiles";
import FeedbackCard from "@/modules/FeedbackCard";
import FeaturesBox from "@/modules/landing/FeaturesBox";
import { GoGraph } from "react-icons/go";
import { RiShieldCheckFill } from "react-icons/ri";
import { AiFillMessage } from "react-icons/ai";
import { BsShieldLockFill } from "react-icons/bs";


export default function Home() {
  // demo data
  const popularCards = [
    {
      id: 1,
      name: "Alex Bumgarner",
      location: "Los Angeles CA, US",
      coverImg: "/twogirlsselfie.png",
      respondsFast: true,
      social: "Instagram",
      price: 300,
      market: "Crypto, Art & Technology",
      stars: 5,
    },
    {
      id: 2,
      name: "Alex Bumgarner",
      location: "Los Angeles CA, US",
      coverImg: "/blonderedshirt.png",
      respondsFast: true,
      social: "Twitter",
      price: 250,
      market: "Crypto, Art & Technology",
      stars: 4,
    },
    {
      id: 3,
      name: "Alex Bumgarner",
      location: "Los Angeles CA, US",
      coverImg: "/blonderedshirt.png",
      respondsFast: false,
      social: "Instagram",
      price: 200,
      market: "Crypto, Art & Technology",
      stars: 4,
    },
    {
      id: 4,
      name: "Alex Bumgarner",
      location: "Los Angeles CA, US",
      coverImg: "/twogirlsselfie.png",
      respondsFast: true,
      social: "Youtube",
      price: 500,
      market: "Crypto, Art & Technology",
      stars: 4.5,
    },
    {
      id: 5,
      name: "Alex Bumgarner",
      location: "Los Angeles CA, US",
      coverImg: "/blonderedshirt.png",
      respondsFast: false,
      social: "Tiktok",
      price: 155,
      market: "Crypto, Art & Technology",
      stars: 3,
    },
  ];
  const howItWorksCards = [
    {
      number: 1,
      icon: <FiSearch className="text-xl" />,
      title: "Search Influencers",
      content:
        "Search through thousands of vetted Twitter, Instagram, TikTok, and YouTube influencers.",
    },
    {
      number: 2,
      icon: <BiWallet className="text-xl" />,
      title: "Purchase Securely",
      content:
        "Safely purchase through iHaven We hold your payment until the work is completed.",
    },
    {
      number: 3,
      icon: <FaRegStar className="text-xl" />,
      title: "Receive Quality Content",
      content:
        "Receive your high-quality content from influencers directly through the platform.",
    },
  ];
  const platforms = [
    { social: "Twitter", coverImg: "/whitehatlady.png" },
    { social: "Youtube", coverImg: "/headsetman.png" },
    { social: "Instagram", coverImg: "/whitehatlady.png" },
    { social: "Tiktok", coverImg: "/redshirtlady.png" },
  ];
  const feedbacks = [
    {
      id: 1,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
    },
    {
      id: 2,
      name: "Jason Duches",
      picture: "/feedbackman.png",
      kind: "Influencer",
      feedback:
        "InfluenceHaven has opened doors to amazing opportunities with brands that truly resonate with my audience. It's been a game-changer for my career.",
    },
    {
      id: 3,
      name: "Jennifer Edward",
      picture: "/feedbacklady.png",
      kind: "User",
      feedback:
        "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
    },
  ];
  const features = [
    {
      icon: <GoGraph className="text-[60px] sm:text-[80px] md:text-[100px] text-primary" />,
      title: "No Upfront Cost",
      body: "Search for influencer for free, No subscription, contracts or fees",
    },
    {
      icon: <RiShieldCheckFill className="text-[60px] sm:text-[80px] md:text-[100px] text-primary" />,
      title: "Verified Creators",
      body: "Every creator is verified by us. Always receive high quality content.",
    },
    {
      icon: <AiFillMessage className="text-[60px] sm:text-[80px] md:text-[100px] text-primary" />,
      title: "Live Chat",
      body: "Reach out to influencers and stay in touch throughtout the whole transaction",
    },
    {
      icon: <BsShieldLockFill className="text-[60px] sm:text-[80px] md:text-[100px] text-primary" />,
      title: "Safe Checkout",
      body: "Your money is held with us untill you approve the creator’s work.",
    },
  ];

  return (
    <main>
      {/* Top banner section */}
      <section className="w-full h-[70vh] sm:h-[74vh] md:h-[78vh] bg-[url('/banner.png')] bg-cover bg-center relative pt-8 sm:pt-5 md:pt-0">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-55 h-full"></div>

        {/* Content */}
        <div className="relative flex flex-col gap-8 sm:gap-12 md:gap-14 items-center justify-center h-full">
          {/* Banner's main text */}
          <div className="text-center px-2">
            <h1
              className="text-transparent bg-clip-text text-[24px] sm:text-[32px] md:text-[38px] lg:text-[46px] font-bold py-2"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #DA95FF 21%, #9746FF 63%)",
              }}
            >
              Shaping Influence by Design
            </h1>

            <p className="text-white text-sm sm:text-[16px] md:text-[18px] lg:text-[20px]" style={{ letterSpacing: "0.2px" }}>
              Connect with social media influencers to elevate your brand with
              compelling content
            </p>
          </div>

          {/* Search section (this will be handled by InputsAndSearch component) */}
          <InputsAndSearch />
        </div>
      </section>

      {/* Influencer section */}
      <section className="flex flex-col gap-14 sm:gap-20 lg:gap-24 my-16 sm:my-20 lg:my-24 ml-4 sm:ml-[45px] md:ml-[52px]">
        {/* Popular Influencers */}
        <div>
          <header className="mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-[19px] sm:text-[22px] md:text-[24px] lg:text-[26px] font-bold">Popular Influencers</h2>
            <p className="text-gray-500 text-[13px] sm:text-base">
              Contract popular influencers across all platforms
            </p>
          </header>

          {/* Cards */}
          <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
            {popularCards.map((card) => (
              <ProductCard
                key={card.id}
                name={card.name}
                location={card.location}
                coverImg={card.coverImg}
                respondsFast={card.respondsFast}
                social={card.social}
                price={card.price}
                market={card.market}
                stars={card.stars}
              />
            ))}
          </section>
        </div>

        {/* Twitter Influencers */}
        <div>
          <header className="mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-[19px] sm:text-[22px] md:text-[24px] lg:text-[26px] font-bold">Twitter</h2>
            <p className="text-gray-500 text-[13px] sm:text-base">
              Contract popular influencers on Twitter(X)
            </p>
          </header>

          {/* Cards */}
          <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
            {popularCards.map((card) => (
              <ProductCard
                key={card.id}
                name={card.name}
                location={card.location}
                coverImg={card.coverImg}
                respondsFast={card.respondsFast}
                price={card.price}
                market={card.market}
                stars={card.stars}
                social={null}
              />
            ))}
          </section>
        </div>

        {/* Instagram Influencers */}
        <div>
          <header className="mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-[19px] sm:text-[22px] md:text-[24px] lg:text-[26px] font-bold">Instagram</h2>
            <p className="text-gray-500 text-[13px] sm:text-base">
              Contract popular influencers on Instagram
            </p>
          </header>

          {/* Cards */}
          <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
            {popularCards.map((card) => (
              <ProductCard
                key={card.id}
                name={card.name}
                location={card.location}
                coverImg={card.coverImg}
                respondsFast={card.respondsFast}
                price={card.price}
                market={card.market}
                stars={card.stars}
                social={null}
              />
            ))}
          </section>
        </div>
      </section>

      {/* Get Started section */}
      <section className="flex flex-col lg:flex-row lg:gap-[100px] md:gap-16 gap-14 my-28 sm:my-36 md:48 items-center mx-4 sm:mx-12 md:mx-20 lg:mx-14 xl:mx-32">
        {/* left */}
        <div className="text-center lg:text-left">
          <p className="text-base md:text-[17px] lg:text-base text-[#B464DF] mb-2">Get Started Today</p>
          <h2 className="text-2xl sm:text-3xl font-bold">
            Our influencer marketing services
          </h2>
          <p className="text-sm sm:text-base mt-5 mb-10">
            Unlock the potential of influencer marketing with InfluencerHaven.
            Whether you are a brand looking to make an impact or an influencer
            seeking new opportunities, we are here to make your journey a
            success.
          </p>

          <span className="flex justify-center lg:justify-start gap-2 md:gap-3">
            <Button>Join as Influencer</Button>
            <Button variant="outline">Sign up</Button>
          </span>
        </div>

        {/* right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-[17px]">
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
      </section>

      {/* How it Works section */}
      <section className="my-28 sm:my-32 lg:my-40 mx-6 sm:mx-12 md:mx-24 xl:mx-32">
        <h2 className="font-bold text-xl sm:text-2xl md:text-[25px] mb-12 sm:mb-20">How it Works</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-10">
          {howItWorksCards.map((card) => (
            <HowItWorksBox
              key={card.number}
              number={card.number}
              icon={card.icon}
              title={card.title}
              content={card.content}
            />
          ))}
        </div>
      </section>

      {/* Middle banner section */}
      <section className="relative mx-0  sm:mx-8 md:mx-16 xl:mx-32 px-6 sm:px-10 md:px-12 xl:px-14 pt-16 md:pt-24 xl:pt-32 pb-24 md:pb-36 xl:pb-48 bg-[url('/middlebanner.png')] bg-cover bg-center rounded-none sm:rounded-2xl">
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-65 h-full rounded-none sm:rounded-2xl"></div>

        <div className="relative flex flex-col gap-8 h-full text-white">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
            Let influencers do the storytelling for your marketing campaign
          </h1>
          <Button variant="outline">Sign up now</Button>
        </div>
      </section>

      {/* Check by Platform section */}
      <section className="my-20 sm:my-30 lg:my-40 mx-4 sm:mx-8 md:mx-12 lg:mx-16 xl:mx-[52px]">
        <header className="mb-8 sm:mb-12">
          <h2 className="text-[19px] sm:text-2xl md:text-[26px] font-bold">Check by Platform</h2>
          <p className="text-gray-500 text-sm sm:text-base">
            Sort our popular influencers by social media platform
          </p>
        </header>

        {/* Cards */}
        <section className="flex gap-5 flex-wrap">
          {platforms.map((platform) => (
            <div
              key={platform.social}
              className="w-[280px] sm:w-[300px] md:w-[320px] h-[180px] sm:h-[200px] md:h-[220px] bg-cover bg-center relative rounded-2xl"
              style={{ backgroundImage: `url(${platform.coverImg})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-10 h-full rounded-2xl"></div>

              <div className="relative p-4 h-full w-full rounded-2xl flex flex-col justify-between">
                <div></div>
                <div className="w-full text-center text-white text-xl sm:text-2xl font-semibold">
                  {platform.social}
                </div>
              </div>
            </div>
          ))}
        </section>
      </section>

      {/* Features section */}
      <section className="my-28 sm:my-32 md:my-36 lg:my-40 mx-4 sm:mx-8 md:mx-14 xl:mx-32 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 lg:gap-10 xl:gap-14">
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
      <section
      className="relative my-24 sm:my-32 md:my-40 mx-0 sm:mx-8 lg:mx-[52px] pt-6 sm:pt-8 md:pt-10 pb-16 sm:pb-24 md:pb-32 pl-3 sm:px-6 md:px-8 lg:px-10 sm:rounded-xl"
      style={{
        backgroundImage:
          "linear-gradient(to bottom, #DA95FF 1%, #9746FF 99%)",
      }}>
        <h2 className="text-[20px] sm:text-2xl md:text-[26px] lg:text-3xl font-bold mb-7 sm:mb-10 md:mb-14 text-black">
          We care about your opinion
        </h2>

        {/* Feedback cards */}
        <section className="flex overflow-x-auto scrollbar-hide">
          {feedbacks.map((feedback) => (
            <FeedbackCard
              key={feedback.id}
              picture={feedback.picture}
              name={feedback.name}
              kind={feedback.kind}
              feedback={feedback.feedback}
            />
          ))}
        </section>

        {/* Next button */}
        <button className="absolute right-[9px] lg:right-[15px] top-1/2 -translate-y-1/2 bg-[#F9F9F9] w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-gray-400 outline-none">
          <BsChevronRight />
        </button>
      </section>


      {/* FAQ section */}
      <section className="my-28 sm:my-32 md:my-40 mx-0 sm:px-8 md:px-10 lg:px-24 w-full">
        <h1 className="text-center text-xl sm:text-2xl md:text-3xl font-bold mb-10 sm:mb-16">
          Frequently Asked Questions
        </h1>
        <AccordionTiles />
      </section>
    </main>
  );
}
