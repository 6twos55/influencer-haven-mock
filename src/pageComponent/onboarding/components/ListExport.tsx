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
  // "Fashion",
  // "Fitness",
  // "Beauty & Skincare",
  // "Food & Cooking",
  // "Travel",
  // "Tech",
  // "Gaming",
  // "Health & Fitness",
  // "Self Development",
  // "Personal Finance",
  // "Entrepreneurship",
  // "DIY & Crafts",
  // "Home Décor",
  // "Photography & Vphy",
  // "Automotive",
  // "Pets & Animals",
  // "Music & Instruments",
  // "Books & Literature",
  // "Art",
  // "Educational",
  // "Vlogging",
];
