"use client";

import React, { useState } from "react";
import { Radio, Select } from "antd";
import Button from "@/modules/Button";
import {
  PiArrowLeft,
  PiCheck,
  PiCopy,
  PiInfo,
  PiInstagramLogoFill,
  PiLock,
  PiTiktokLogoFill,
  PiXLogoFill,
  PiYoutubeLogoFill,
} from "react-icons/pi";
import Input from "@/modules/Input";
import QRCode from "react-qr-code";
import Verify from "../../../../public/verify.svg";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import apiRequest from "../../../../utils/apiRequest";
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

interface InfluencerProps {
  goBack: () => void;
}
type CoinOption = {
  value: string;
  labelText: string;
  label: React.JSX.Element;
};
interface PaymentData {
  price_amount: number;
  pay_address: string;
  pay_amount: number;
  network: string;
}
const platforms = [
  { name: "Youtube", icon: <PiYoutubeLogoFill /> },
  { name: "Instagram", icon: <PiInstagramLogoFill /> },
  { name: "X (Twitter)", icon: <PiXLogoFill /> },
  { name: "Tiktok", icon: <PiTiktokLogoFill /> },
];

const categories = [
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

const Influencer = ({ goBack }: InfluencerProps) => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Crypto");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [selectedGender, setSelectedGender] = useState<
    "female" | "male" | "ratherNotSay" | null
  >(null);
  const [selectedCoin, setSelectedCoin] = useState<CoinOption | null>(null);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [isAmountCopied, setIsAmountCopied] = useState(false);
  const [isAddressCopied, setIsAddressCopied] = useState(false);

  const { toast } = useToast();

  const handleNextStep = () => {
    if (step < 6) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const togglePlatform = (platform: string) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(
        selectedPlatforms.filter((item) => item !== platform)
      );
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform]);
    }
  };

  const toggleCategory = (category: string) => {
    if (category === "Crypto") {
      if (selectedCategory.includes(category)) {
        setSelectedCategory("");
        // setSelectedCategory([]);
      } else {
        setSelectedCategory(category);
        // setSelectedCategory([category]);
      }
    }
  };

  const handleGenderChange = (gender: "female" | "male" | "ratherNotSay") => {
    setSelectedGender(gender);
  };

  const handleGenderSubmit = async () => {
    if (!selectedGender) {
      toast({ description: "Please select a gender." });
      return;
    }

    const payload = { gender: selectedGender };

    setLoading(true);
    try {
      const response = await apiRequest("PATCH", "/user", payload);

      if (response.success) {
        toast({
          title: "Success",
          description: "Gender updated successfully!",
        });
        handleNextStep();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update gender.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Error occurred while updating gender. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePlatformSubmit = async () => {
    if (selectedPlatforms.length === 0) {
      toast({ description: "Please select at least one platform." });
      return;
    }

    const payload = {
      useMedia: {
        instagram: selectedPlatforms.includes("Instagram"),
        youtube: selectedPlatforms.includes("Youtube"),
        twitter: selectedPlatforms.includes("X (Twitter)"),
        tiktok: selectedPlatforms.includes("Tiktok"),
      },
    };

    setLoading(true);
    try {
      const response = await apiRequest("PATCH", "/setup", payload);

      if (response.success) {
        toast({
          title: "Success",
          description: "Social media platforms updated successfully!",
        });
        handleNextStep();
      } else {
        toast({
          title: "Error",
          description:
            response.message || "Failed to update social media platforms.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Error occurred while updating platforms. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySubmit = async () => {
    if (!selectedCategory) {
      toast({ description: "Please select a category." });
      return;
    }

    const payload = { category: "crypto" };

    setLoading(true);
    try {
      const response = await apiRequest("PATCH", "/setup", payload);

      if (response.success) {
        toast({
          title: "Success",
          description: "Category updated successfully!",
        });
        handleNextStep();
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update category.",
        });
        handleNextStep();
      }
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Error occurred while updating category. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const coinOptions = [
    {
      value: "1",
      labelText: "SOL",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={sol}
            alt="sol"
            width={1000}
            height={1000}
            className="w-6 h-6 md:w-8 md:h-8 object-cover"
          />
          <span>Sol</span>
        </div>
      ),
    },
    {
      value: "2",
      labelText: "BTC",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={btc}
            alt="btc"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>Btc</span>
        </div>
      ),
    },
    {
      value: "3",
      labelText: "ETH",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={eth}
            alt="eth"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>Eth</span>
        </div>
      ),
    },
    {
      value: "4",
      labelText: "USDT",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={usdt}
            alt="Usdt"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>USDT</span>
        </div>
      ),
    },
    {
      value: "5",
      labelText: "USDC",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={usdc}
            alt="Usdc"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>USDC</span>
        </div>
      ),
    },
    {
      value: "6",
      labelText: "BNB",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={bnb}
            alt="bnb"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>bnb</span>
        </div>
      ),
    },
    {
      value: "7",
      labelText: "DOGE",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={doge}
            alt="doge"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>doge</span>
        </div>
      ),
    },
    {
      value: "8",
      labelText: "ADA",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={ada}
            alt="ada"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>ada</span>
        </div>
      ),
    },
    {
      value: "9",
      labelText: "TRX",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={trx}
            alt="trx"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>trx</span>
        </div>
      ),
    },
    {
      value: "10",
      labelText: "TON",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={ton}
            alt="ton"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>ton</span>
        </div>
      ),
    },
    {
      value: "11",
      labelText: "SUI",
      label: (
        <div className="flex items-center gap-2 uppercase">
          <Image
            src={sui}
            alt="sui"
            width={1000}
            height={1000}
            className="w-8 h-8 object-cover"
          />
          <span>sui</span>
        </div>
      ),
    },
  ];

  const handleCoinSubmit = async () => {
    if (!selectedCoin) {
      toast({ description: "Please select a coin." });
      return;
    }

    const payload = { currency: selectedCoin.labelText };

    setLoading(true);
    try {
      const response = await apiRequest("POST", "/payment/subscribe", payload);

      if (response.success) {
        toast({ title: "Success", description: "Coin selected successfully!" });
        handleNextStep();
        setPaymentData(response.data);
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to process coin selection.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Error occurred while selecting coin. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCoin = (value: string) => {
    const selected = coinOptions.find((coin) => coin.value === value) || null;
    setSelectedCoin(selected);
  };

  const handleAmountCopy = (text: string | number | null) => {
    if (!text) {
      toast({
        description: "No text to copy!",
      });
      return;
    }

    navigator.clipboard
      .writeText(String(text))
      .then(() => {
        toast({
          description: `${paymentData?.pay_amount} Copied to clipboard`,
        });
        setIsAmountCopied(true);
        setTimeout(() => {
          setIsAmountCopied(false);
        }, 2000);
      })
      .catch((err) => {
        toast({
          description: "Failed to copy text",
        });
      });
  };
  const handleAddressCopy = (text: string | number | null) => {
    if (!text) {
      toast({
        description: "No text to copy!",
      });
      return;
    }

    navigator.clipboard
      .writeText(String(text))
      .then(() => {
        toast({
          description: `${paymentData.pay_address.slice(
            0,
            20
          )}...${paymentData.pay_address.slice(-5)} Copied to clipboard`,
        });
        setIsAddressCopied(true);
        setTimeout(() => {
          setIsAddressCopied(false);
        }, 2000);
      })
      .catch((err) => {
        toast({
          description: "Failed to copy text",
        });
      });
  };

  return (
    <div className="flex items-center justify-center md:h-[90dvh] overflow-scroll w-full">
      {step === 1 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex-col gap-3 flex w-full">
            <div
              onClick={goBack}
              className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
            >
              <PiArrowLeft />
            </div>
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              What's your gender?
            </span>
          </div>

          <div
            className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
              selectedGender === "female" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("female")}
          >
            <Radio checked={selectedGender === "female"} />
            <span>Female</span>
          </div>
          <div
            className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
              selectedGender === "male" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("male")}
          >
            <Radio checked={selectedGender === "male"} />
            <span>Male</span>
          </div>
          <div className="w-full flex flex-col gap-2">
            <div
              className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
                selectedGender === "ratherNotSay" ? "border-primary" : ""
              }`}
              onClick={() => handleGenderChange("ratherNotSay")}
            >
              <Radio checked={selectedGender === "ratherNotSay"} />
              <span>Rather not say</span>
            </div>
          </div>

          <Button
            variant="large"
            onClick={handleGenderSubmit}
            disable={loading}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway md:mt-0 mt-[2rem]">
            What social media influencer are you?
          </span>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-3 w-full">
            {platforms.map((platform, index) => (
              <div
                key={index}
                onClick={() => togglePlatform(platform.name)}
                className={`bg-[#F9F9F9] dark:bg-[#13141e] overflow-hidden relative group cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center${
                  selectedPlatforms.includes(platform.name)
                    ? "bg-[#f9f0ffb2]"
                    : ""
                }`}
              >
                <div className="font-bold w-[80%] md:text-xl text-center flex items-center justify-center flex-1 flex-col gap-2">
                  {platform.name}
                  {platform.icon}
                </div>

                <div
                  className={`bg-primary lg:group-hover:translate-x-0 transition transform absolute top-0 right-0 p-2 rounded-bl-2xl ${
                    selectedPlatforms.includes(platform.name)
                      ? "translate-x-0"
                      : "translate-x-8"
                  }`}
                >
                  <PiCheck color="white" />
                </div>
              </div>
            ))}
          </div>
          <Button
            variant="large"
            onClick={handlePlatformSubmit}
            disable={loading}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
          </Button>
        </div>
      )}

      {step === 3 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex-col gap-3 flex w-full">
            <div
              onClick={handlePrevStep}
              className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
            >
              <PiArrowLeft />
            </div>
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              Select the category that matches your content
            </span>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 gap-3 w-full overflow-y-scroll lg:h-[60vh] h-[60vh] md:h-[50vh] ">
            {categories.map((category) => {
              const isSelected = selectedCategory.includes(category.name);
              const isCrypto = category.name === "Crypto";

              return (
                <div
                  key={category.id}
                  onClick={() => toggleCategory(category.name)}
                  className={`flex relative items-center justify-center border ${
                    isCrypto
                      ? "border-[#BCBCBC] dark:border-primary"
                      : "border-gray-400 dark:border-gray-600 cursor-not-allowed"
                  } rounded-lg p-3 ${
                    isCrypto ? "cursor-pointer" : "opacity-50"
                  } lg:hover:bg-[#f9f0ffb2] dark:lg:hover:bg-[#27212eb2] ${
                    isSelected && isCrypto
                      ? "bg-[#f9f0ffb2] dark:bg-[#27212eb2]"
                      : ""
                  }`}
                >
                  {category.name}

                  <div
                    className={`transition absolute top-0 right-0 p-[5px] rounded-bl-lg rounded-tr-[7px] ${
                      isSelected
                        ? "bg-primary flex"
                        : !isCrypto
                        ? "bg-gray-500 flex"
                        : "hidden"
                    }`}
                  >
                    {isCrypto ? (
                      <PiCheck color="white" size={10} />
                    ) : (
                      <PiLock color="white" size={10} />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <Button
            variant="large"
            disable={loading}
            onClick={handleCategorySubmit}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
          </Button>
        </div>
      )}

      {step === 4 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="w-full flex items-center md:gap-[1.5rem] gap-[0.5rem]  mb-[2rem]">
            <div className="flex gap-2 items-center">
              <div className="p-1.5 px-[0.8rem] text-sm md:p-2 md:px-4 bg-primary rounded-full text-white w-fit ">
                1
              </div>
              <div className="text-sm">Choose asset</div>
            </div>
            <div className="border-[#C5C5C5] md:w-[100px] w-[20px] border-b"></div>
            <div className="flex gap-2 items-center">
              <div className="p-1.5 px-[0.8rem] text-sm md:p-2 md:px-4 bg-[#f5f5f5] dark:bg-[#363636ac] border-[#C5C5C5] rounded-full w-fit text-[#5C5C5C] dark:text-white ">
                2
              </div>
              <div className="text-[#5C5C5C] text-sm">Send Deposit</div>
            </div>
          </div>

          <div className="flex-col gap-3 flex w-full">
            <div
              onClick={handlePrevStep}
              className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
            >
              <PiArrowLeft />
            </div>
            <Select
              className="w-full custom-select"
              showSearch
              placeholder="Select a crypto coin"
              filterOption={(input, option) =>
                (option?.labelText ?? "")
                  .toLowerCase()
                  .includes(input.toLowerCase())
              }
              options={coinOptions}
              onChange={handleSelectCoin}
            />
          </div>

          <div className="flex items-start w-full mt-3 md:mt-[2rem] flex-col">
            <span className="font-medium">Amount to pay</span>
            <span className="text-[#5C5C5C] font-medium text-[14px]">
              - $100
            </span>
          </div>

          <div className="border-[#C5C5C5] dark:border-[##888] w-full border-b"></div>

          <div>
            <p>
              {` Don't worry`}, using{" "}
              <span className="font-medium">iHaven</span> is free, but we do
              charge a <span className="font-medium">$100</span> fee for
              influencer to sign up.
            </p>
            <p>
              {`We collect this fee to ensure that brands know you're a trusted
                creator who's serious about collaborations, so they can
                confidently work with you without concerns about wasted time or
                resources.`}
            </p>
          </div>
          <Button variant="large" disable={loading} onClick={handleCoinSubmit}>
            {loading ? <LoaderCircle className="animate-spin" /> : "Next step"}
          </Button>
          <span className="text-[#ff4343] text-[13px] items-start gap-1 flex">
            <PiInfo size={20} />
            Note: User should send the exact amount shown on screen, if user
            sends less than required amount contact support.
          </span>
        </div>
      )}

      {step === 5 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[70%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="w-full flex items-center md:gap-[1.5rem] gap-[0.5rem] mb-[2rem]">
            <div className="flex gap-2 items-center">
              <div
                onClick={handlePrevStep}
                className="p-1.5 flex dark:text-white items-center gap-2 px-[0.8rem] text-sm md:p-2 md:px-4 bg-[#f5f5f5] dark:bg-[#363636ac] border-[#C5C5C5] rounded-full w-fit text-[#5C5C5C] "
              >
                <PiArrowLeft /> 1
              </div>
              <div className="text-[#5C5C5C] text-sm"> Choose asset</div>
            </div>
            <div className="border-[#C5C5C5] md:w-[100px] w-[20px] border-b"></div>
            <div className="flex gap-2 items-center">
              <div className="p-1.5 px-[0.8rem] text-sm md:p-2 md:px-4 bg-primary rounded-full text-white w-fit ">
                2
              </div>
              <div className="text-sm">Send Deposit</div>
            </div>
          </div>
          <div className="flex w-full flex-col md:flex-row gap-4">
            <div className="flex-1 flex justify-center items-center">
              <QRCode value={paymentData?.pay_address ?? ""} />
            </div>

            <div className="flex-1 flex flex-col gap-2 md:w-[50%]">
              <div className="flex items-center w-full gap-1 justify-between">
                <span className="font-medium text-[#5C5C5C]">Amount</span>
                <span className="font-medium">
                  - ${paymentData?.price_amount}
                </span>
              </div>

              <div className="flex items-center w-full gap-1 justify-between">
                <span className="font-medium uppercase">
                  {paymentData?.pay_amount} {paymentData?.network}
                </span>
                <div
                  onClick={() =>
                    handleAmountCopy(paymentData?.pay_amount ?? "")
                  }
                  className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]"
                >
                  {isAmountCopied ? <PiCheck /> : <PiCopy />}
                </div>
              </div>

              <div className="flex flex-col mt-4">
                <span className="font-medium text-[#5C5C5C]">Address</span>

                <div className="flex items-center w-full gap-1 justify-between">
                  <span className="font-semibold w-[90%]">
                    {paymentData?.pay_address
                      ? `${paymentData.pay_address.slice(
                          0,
                          20
                        )}...${paymentData.pay_address.slice(-5)}`
                      : ""}
                  </span>

                  <div
                    onClick={() => {
                      handleAddressCopy(paymentData?.pay_address ?? "");
                    }}
                    className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]"
                  >
                    {isAddressCopied ? <PiCheck /> : <PiCopy />}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Button variant="large" onClick={handleNextStep}>
            I have made payment
          </Button>
        </div>
      )}

      {step === 6 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <Image
            src={Verify}
            alt="verify"
            width={1000}
            height={1000}
            className="w-[10rem] h-[10rem] object-cover"
          />
          <span className="font-bold text-xl md:text-3xl text-center lg:text-4xl font-raleway">
            Your payment has been verified! Welcome to Influencer Haven.
          </span>
          <Button variant="large" href="/">
            Continue to Home page
          </Button>
        </div>
      )}
    </div>
  );
};

export default Influencer;
