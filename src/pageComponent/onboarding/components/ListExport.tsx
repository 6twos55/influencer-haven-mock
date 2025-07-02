import Image, { StaticImageData } from "next/image";
import btc from "../../../../public/coin-logo/bitcoin-btc-logo.png";
import eth from "../../../../public/coin-logo/ethereum-eth-logo.png";
import usdt from "../../../../public/coin-logo/tether-usdt-logo.png";
import usdc from "../../../../public/coin-logo/usd-coin-usdc-logo.png";
import sol from "../../../../public/coin-logo/solana-sol-logo.png";
import bnb from "../../../../public/coin-logo/bnb-bnb-logo.png";
import doge from "../../../../public/coin-logo/dogecoin-doge-logo.png";
import ada from "../../../../public/coin-logo/cardano-ada-logo.png";
import trx from "../../../../public/coin-logo/tron-trx-logo.png";
import ton from "../../../../public/coin-logo/toncoin-ton-logo.png";
import sui from "../../../../public/coin-logo/sui-sui-logo.png";
import wallet from "../../../../public/wallet.svg";
import verified from "../../../../public/verified.svg";
import chat from "../../../../public/chat.svg";
import padlock from "../../../../public/padlock.svg";

const Coin = ({
  coinLogo,
  label,
}: {
  coinLogo: string | StaticImageData;
  label: string;
}) => {
  return (
    <div>
      <div className="flex items-center gap-2 uppercase">
        <Image
          src={coinLogo}
          alt="sol"
          width={1000}
          height={1000}
          className="w-6 h-6 md:w-8 md:h-8 object-cover"
        />
        <span>{label}</span>
      </div>
    </div>
  );
};

const coinOptionData = [
  { value: "1", labelText: "SOL", label: { coinLogo: sol, label: "sol" } },
  { value: "2", labelText: "BTC", label: { coinLogo: btc, label: "btc" } },
  { value: "3", labelText: "ETH", label: { coinLogo: eth, label: "eth" } },
  { value: "4", labelText: "USDT", label: { coinLogo: usdt, label: "usdt" } },
  { value: "5", labelText: "USDC", label: { coinLogo: usdc, label: "usdc" } },
  { value: "6", labelText: "BNB", label: { coinLogo: bnb, label: "bnb" } },
  { value: "7", labelText: "DOGE", label: { coinLogo: doge, label: "doge" } },
  { value: "8", labelText: "ADA", label: { coinLogo: ada, label: "ada" } },
  { value: "9", labelText: "TRX", label: { coinLogo: trx, label: "trx" } },
  { value: "10", labelText: "TON", label: { coinLogo: ton, label: "ton" } },
  { value: "11", labelText: "SUI", label: { coinLogo: sui, label: "sui" } },
];

export const coinOptions = coinOptionData.map((coin) => ({
  value: coin.value,
  labelText: coin.labelText,
  label: <Coin coinLogo={coin.label.coinLogo} label={coin.label.label} />,
}));

export const ValueCategories = [
  { value: "Crypto", label: "Crypto" },
  { value: "Fashion", label: "Fashion" },
  { value: "Fitness", label: "Fitness" },
  { value: "Beauty & Skincare", label: "Beauty & Skincare" },
  { value: "Food & Cooking", label: "Food & Cooking" },
  { value: "Travel", label: "Travel" },
  { value: "Tech", label: "Tech" },
  { value: "Gaming", label: "Gaming" },
  { value: "Health & Fitness", label: "Health & Fitness" },
  { value: "Self Development", label: "Self Development" },
  { value: "Personal Finance", label: "Personal Finance" },
  { value: "Entrepreneurship", label: "Entrepreneurship" },
  { value: "DIY & Crafts", label: "DIY & Crafts" },
  { value: "Home Décor", label: "Home Décor" },
  { value: "Photography & videography", label: "Photography & videography" },
  { value: "Automotive", label: "Automotive" },
  { value: "Pets & Animals", label: "Pets & Animals" },
  { value: "Music & Instruments", label: "Music & Instruments" },
  { value: "Books & Literature", label: "Books & Literature" },
  { value: "Art", label: "Art" },
  { value: "Educational", label: "Educational" },
  { value: "Vlogging", label: "Vlogging" },
];

export const categories = [
  { id: 1, name: "Crypto" },
  { id: 2, name: "Fashion" },
  { id: 3, name: "Fitness" },
  { id: 4, name: "Beauty & Skincare" },
  { id: 5, name: "Food & Cooking" },
  { id: 6, name: "Travel" },
  { id: 7, name: "Tech" },
  { id: 8, name: "Gaming" },
  { id: 9, name: "Health & Fitness" },
  { id: 10, name: "Self Development" },
  { id: 11, name: "Personal Finance" },
  { id: 12, name: "Entrepreneurship" },
  { id: 13, name: "DIY & Crafts" },
  { id: 14, name: "Home Décor" },
  { id: 15, name: "Photography & Videography" },
  { id: 16, name: "Automotive" },
  { id: 17, name: "Pets & Animals" },
  { id: 18, name: "Music & Instruments" },
  { id: 19, name: "Books & Literature" },
  { id: 20, name: "Art" },
  { id: 21, name: "Educational" },
  { id: 22, name: "Vlogging" },
];

export const noIdCategories = [
  "Crypto",
  "Fashion",
  "Fitness",
  "Beauty & Skincare",
  "Food & Cooking",
  "Travel",
  "Tech",
  "Gaming",
  "Health & Fitness",
  "Self Development",
  "Personal Finance",
  "Entrepreneurship",
  "DIY & Crafts",
  "Home Décor",
  "Photography & Videography",
  "Automotive",
  "Pets & Animals",
  "Music & Instruments",
  "Books & Literature",
  "Art",
  "Educational",
  "Vlogging",
];

export const durationOptions = [
  { value: "1", label: "1 Day" },
  { value: "2", label: "2 Days" },
  { value: "3", label: "3 Days" },
  { value: "4", label: "4 Days" },
  { value: "5", label: "5 Days" },
];

export const platformOptions = [
  { value: "Instagram", label: "Instagram" },
  { value: "Tiktok", label: "TikTok" },
  { value: "X", label: "X" },
  { value: "Youtube", label: "YouTube" },
];

export const faqs = [
  {
    faqId: "faqId-1",
    question: "What is Influencer Haven?",
    answer:
      "Influencer Haven is a marketing agency that connects influencers with brands, making collaborations seamless and effective.",
  },
  {
    faqId: "faqId-2",
    question: "What is influencer marketing?",
    answer:
      "Influencer marketing is a strategy that leverages the reach and credibility of influencers to promote businesses and products.",
  },
  {
    faqId: "faqId-3",
    question: "How can I find the right influencer for my brand?",
    answer:
      "Influencer Haven provides various filters and categories to help you find the perfect influencer to represent your brand.",
  },
  {
    faqId: "faqId-4",
    question: "How can I sign up as an influencer?",
    answer:
      "To join, influencers must have a minimum of 1,000 followers and pay a non-refundable $100 fee to ensure the quality and security of our platform.",
  },
  {
    faqId: "faqId-5",
    question: "How can I earn as a marketing agency?",
    answer:
      "All accounts receive a unique referral code, allowing you to earn 50% of the sign-up fee and 2% of all influencer job earnings.",
  },
];

export const feedbacks = [
  {
    id: 1,
    name: "Jennifer Edward",
    picture: "/feedbacklady.png",
    kind: "User",
    feedback:
      "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
    rating: 5,
  },
  {
    id: 2,
    name: "Jason Duches",
    picture: "/feedbackman.png",
    kind: "Influencer",
    feedback:
      "InfluenceHaven has opened doors to amazing opportunities with brands that truly resonate with my audience. It's been a game-changer for my career.",
    rating: 4,
  },
  {
    id: 3,
    name: "Jennifer Edward",
    picture: "/feedbacklady.png",
    kind: "User",
    feedback:
      "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
    rating: 5,
  },
  {
    id: 4,
    name: "Jennifer Edward",
    picture: "/feedbacklady.png",
    kind: "User",
    feedback:
      "Working with InfluenceHaven hastransformed our marketing approach. We've seen incredible engagement and ROI from our influencer partnerships",
    rating: 3.5,
  },
];

export const features = [
  {
    icon: wallet.src,
    title: "No Upfront Cost",
    body: "Search for influencers for free, no subscription, contracts or fees",
  },
  {
    icon: verified.src,
    title: "Verified Creators",
    body: "Every creator is verified by us. Always receive high quality content",
  },
  {
    icon: chat.src,
    title: "Live chat",
    body: "Reach out to influencers and stay in contact throughout the process",
  },
  {
    icon: padlock.src,
    title: "Safe Checkout",
    body: "Your money is not released until you approve the creator's work",
  },
];

export const howItWorksItems = [
  {
    key: "1",
    title: "Find An Influencer",
    content:
      "Visit the Discover page to find the perfect influencer to create content for your brand.",
    image: "/handonlaptop.png",
  },
  {
    key: "2",
    title: "Purchase Securely",
    content:
      "Make your payment safely through Influencer Haven. We securely hold your funds until the work is completed.",
    image: "/blonderedshirt.png",
  },
  {
    key: "3",
    title: "Receive Quality Content",
    content:
      "Get high-quality content delivered directly from influencers through our platform.",
    image: "/handonlaptop.png",
  },
];
