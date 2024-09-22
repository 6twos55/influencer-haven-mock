import Button from "@/modules/Button";
import GetStartedBox from "@/modules/landing/GetStartedBox";
import HowItWorksBox from "@/modules/landing/HowItWorksBox";
import InputsAndSearch from "@/modules/landing/InputsAndSearch";
import ProductCard from "@/modules/landing/ProductCard";
import { FaChevronRight, FaRegStar } from "react-icons/fa";
import { FiChevronRight, FiSearch } from "react-icons/fi";
import { BsChevronRight } from "react-icons/bs";
import { BiWallet } from "react-icons/bi";
import AccordionTiles from "@/modules/AccordionTiles";
import FeedbackCard from "@/modules/FeedbackCard";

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

  return (
    <main>
      {/* Top banner section */}
      <section className="w-full h-[78vh] bg-[url('/banner.png')] bg-cover bg-center relative">
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-55 h-full"></div>

        <div className="relative flex flex-col gap-14 items-center justify-center h-full pt-32">
          {/* Banner's main text */}
          <div className="text-center">
            <h1
              className="text-transparent bg-clip-text text-[40px] font-extrabold"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #DA95FF 21%, #9746FF 63%)",
              }}
            >
              Shaping Influence by Design
            </h1>

            <p
              className="text-white text-[19px]"
              style={{ letterSpacing: "0.2px" }}
            >
              Connect with social media influencers to elevate your brand with
              compelling content
            </p>
          </div>

          {/* Search section */}
          <InputsAndSearch />
        </div>
      </section>

      {/* Influencer section  */}
      <section className="flex flex-col gap-24 my-24 ml-[52px]">
        {/* Popular Influencers */}
        <div>
          <header className="mb-12">
            <h2 className="text-[26px] font-bold">Popular Influencers</h2>
            <p className="text-gray-500">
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
          <header className="mb-12">
            <h2 className="text-[26px] font-bold">Twitter</h2>
            <p className="text-gray-500">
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
          <header className="mb-12">
            <h2 className="text-[26px] font-bold">Instagram</h2>
            <p className="text-gray-500">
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

      {/* Get started section */}
      <section className="flex gap-[100px] my-48 items-center mx-32">
        {/* left */}
        <div>
          <p className="text-[#B464DF] mb-2">Get Started Today</p>
          <h2 className="text-3xl font-bold">
            Our influencer marketing services
          </h2>
          <p className="text-[16px] mt-5 mb-10">
            Unlock the potential of influencer marketing with InfluencerHaven.
            Whether you are a brand looking to make an impact or an influencer
            seeking new opportunities, we are here to make your journey a
            success.
          </p>

          <span className="flex gap-3">
            <Button>Join as Influencer</Button>
            <Button variant="outline">Sign up</Button>
          </span>
        </div>

        {/* right */}
        <div className="grid grid-cols-2 gap-[17px]">
          <span className="flex flex-col gap-[17px] mt-20">
            <GetStartedBox
              main="Influencer"
              description="Connect with top influencers in your niche who engage with your content, building trust and targeted campaigns for your brand."
            />

            <GetStartedBox
              main="Services"
              description="Customized influencer services, including posts and videos, tailored to meet your unique needs and amplify your message."
            />
          </span>

          <span className="flex flex-col gap-[17px]">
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
      <section className="my-40 mx-32">
        <h2 className="font-bold text-[25px] mb-20">How it Works</h2>

        <div className="grid grid-cols-2 gap-10">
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
      <section className="relative mx-32 px-14 pt-32 pb-48 bg-[url('/middlebanner.png')] bg-cover bg-center rounded-2xl">
        {/* dark overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-65 h-full rounded-2xl"></div>

        <div className="relative flex flex-col gap-8 h-full text-white">
          <h1 className="text-4xl font-bold xl:w-2/3">
            Let influencers do the storytelling for your marketing campaign
          </h1>
          <Button variant="outline">Sign up now</Button>
        </div>
      </section>

      {/* Check by Platform section */}
      <section className="my-40 mx-[52px]">
        <header className="mb-12">
          <h2 className="text-[26px] font-bold">Check by Platform</h2>
          <p className="text-gray-500">
            Sort our popular influencers by social media platform
          </p>
        </header>

        {/* Cards */}
        <section className="flex gap-5">
          {platforms.map((platform) => (
            <div
              key={platform.social}
              className="w-[320px] h-[220px] bg-cover bg-center relative rounded-2xl"
              style={{ backgroundImage: `url(${platform.coverImg})` }}
            >
              <div className="absolute inset-0 bg-black bg-opacity-10 h-full rounded-2xl"></div>

              <div className="relative p-4 h-full w-full rounded-2xl flex flex-col justify-between">
                <div></div>
                <div className="w-full text-center text-white text-2xl font-semibold">
                  {platform.social}
                </div>
              </div>
            </div>
          ))}
        </section>
      </section>

      {/* Features section */}
      <section>Features boxes</section>

      {/* Customer Feedback section */}
      <section
        className="my-40 mx-[52px] pt-10 pb-32 px-10 rounded-xl"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, #DA95FF 1%, #9746FF 99%)",
        }}
      >
        <h2 className="text-3xl font-bold mb-14">We care about your opinion</h2>

        {/* Feedback cards */}
        <section className="relative flex gap-4">
          {feedbacks.map((feedback) => (
            <FeedbackCard
              key={feedback.id}
              picture={feedback.picture}
              name={feedback.name}
              kind={feedback.kind}
              feedback={feedback.feedback}
            />
          ))}

          {/* Next button */}
          <button className="absolute -right-6 top-1/2 -translate-y-1/2 bg-[#F9F9F9] w-12 h-12 flex items-center justify-center rounded-full border border-gray-400 outline-none">
            <BsChevronRight />
          </button>
        </section>
      </section>

      {/* FAQ section */}
      <section className="my-40 px-24 w-full">
        <h1 className="text-center text-3xl font-bold mb-16">
          Frequently Asked Questions
        </h1>
        <AccordionTiles />
      </section>
    </main>
  );
}
