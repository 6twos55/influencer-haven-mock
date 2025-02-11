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
    question: "What is Influencer Marketing?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
  {
    faqId: "faqId-2",
    question: "What is Influencer Haven?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
  {
    faqId: "faqId-3",
    question: " Are there any cost to join as an influencer?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
  {
    faqId: "faqId-4",
    question: "How Can I Find the Right Influencers for My Brand?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
  },
  {
    faqId: "faqId-5",
    question: "How do I get matched with brands?",
    answer:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online following (influencers) to promote their products, services, or brand message. These influencers can be social media personalities, bloggers, vloggers, or industry experts who have built trust and credibility with their audience.",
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
    rating: 5,
  },
];

export const features = [
  {
    icon: wallet.src,
    title: "No upfront Cost",
    body: "Search for influencer for free, No subscription, contracts or fees",
  },
  {
    icon: verified.src,
    title: "Verified Creators",
    body: "Every creator is verified by us. Always receive high quality content.",
  },
  {
    icon: chat.src,
    title: "Live chat",
    body: "Reach out to influencers and stay in touch throughtout the whole transaction",
  },
  {
    icon: padlock.src,
    title: "Safe Checkout",
    body: "Your money is held with us untill you approve the creator’s work.",
  },
];

export const howItWorksItems = [
  {
    key: "1",
    title: "Search Influencers",
    content:
      "Influencer marketing is a strategy where brands collaborate with individuals who have a significant online.",
    image: "/handonlaptop.png",
  },
  {
    key: "2",
    title: "Purchase Securely",
    content:
      "Safely purchase through iHaven We hold your payment until the work is completed.",
    image: "/blonderedshirt.png",
  },
  {
    key: "3",
    title: "Receive Quality Content",
    content:
      "Receive your high-quality content from influencers directly through the platform.",
    image: "/handonlaptop.png",
  },
];
