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
  PiTiktokLogoFill,
  PiXLogoFill,
  PiYoutubeLogoFill,
} from "react-icons/pi";
import Input from "@/modules/Input";
import QRCode from "react-qr-code";
import Verify from "../../../../public/verify.svg";
import Image from "next/image";

interface InfluencerProps {
  goBack: () => void;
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
  const [selectedGender, setSelectedGender] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [step, setStep] = useState(1);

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
    if (selectedCategory.includes(category)) {
      setSelectedCategory(selectedCategory.filter((item) => item !== category));
    } else {
      setSelectedCategory([...selectedCategory, category]);
    }
  };

  const handleGenderChange = (gender: string) => {
    setSelectedGender(gender);
  };

  const coinOptions = [
    {
      value: "1",
      labelText: "sol",
      label: (
        <div className="flex items-center gap-2">
          <img
            src="https://cryptologos.cc/logos/solana-sol-logo.png?v=035"
            alt="sol"
            className="w-6 h-6 md:w-8 md:h-8 object-cover"
          />
          <span>Sol</span>
        </div>
      ),
    },
    {
      value: "2",
      labelText: "btc",
      label: (
        <div className="flex items-center gap-2">
          <img
            src="https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=035"
            alt="btc"
            className="w-8 h-8 object-cover"
          />
          <span>Btc</span>
        </div>
      ),
    },
    {
      value: "3",
      labelText: "eth",
      label: (
        <div className="flex items-center gap-2">
          <img
            src="https://cryptologos.cc/logos/ethereum-eth-logo.png?v=035"
            alt="eth"
            className="w-8 h-8 object-cover"
          />
          <span>Eth</span>
        </div>
      ),
    },
    {
      value: "4",
      labelText: "Usdt",
      label: (
        <div className="flex items-center gap-2">
          <img
            src="https://cryptologos.cc/logos/tether-usdt-logo.png?v=035"
            alt="Usdt"
            className="w-8 h-8 object-cover"
          />
          <span>Usdt</span>
        </div>
      ),
    },
  ];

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
              selectedGender === "Female" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("Female")}
          >
            <Radio checked={selectedGender === "Female"} />
            <span>Female</span>
          </div>
          <div
            className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
              selectedGender === "Male" ? "border-primary" : ""
            }`}
            onClick={() => handleGenderChange("Male")}
          >
            <Radio checked={selectedGender === "Male"} />
            <span>Male</span>
          </div>
          <div className="w-full flex flex-col gap-2">
            <div
              className={`border flex gap-2 w-full p-4 rounded-lg cursor-pointer ${
                selectedGender === "Others" ? "border-primary" : ""
              }`}
              onClick={() => handleGenderChange("Others")}
            >
              <Radio checked={selectedGender === "Others"} />
              <span>Others</span>
            </div>
            {selectedGender === "Others" && (
              <Input placeholder="Other gender" />
            )}
          </div>

          <Button variant="large" onClick={handleNextStep}>
            Continue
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
          <Button variant="large" onClick={handleNextStep}>
            Continue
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
            {categories.map((category, index) => (
              <div
                key={index}
                onClick={() => toggleCategory(category.name)}
                className={`flex relative items-center justify-center border border-[#BCBCBC] dark:border-[#888] rounded-lg p-3 cursor-pointer lg:hover:bg-[#f9f0ffb2] dark:lg:hover:bg-[#27212eb2] ${
                  selectedCategory.includes(category.name) &&
                  "bg-[#f9f0ffb2] dark:bg-[#27212eb2] "
                }`}
              >
                {category.name}

                <div
                  className={`bg-primary transition absolute top-0 right-0 p-[5px] rounded-bl-lg rounded-tr-[7px] ${
                    selectedCategory.includes(category.name) ? "flex" : "hidden"
                  }`}
                >
                  <PiCheck color="white" size={10} />
                </div>
              </div>
            ))}
          </div>
          <Button variant="large" onClick={handleNextStep}>
            Continue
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
              <div className="p-1.5 px-[0.8rem] text-sm md:p-2 md:px-4 bg-[#f5f5f5] border-[#C5C5C5] rounded-full w-fit text-[#5C5C5C] ">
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
          <Button variant="large" onClick={handleNextStep}>
            Next step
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
              <div className="p-1.5 px-[0.8rem] text-sm md:p-2 md:px-4 bg-[#f5f5f5] border-[#C5C5C5] rounded-full w-fit text-[#5C5C5C] ">
                1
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
              <QRCode value="5V76DjLwmiLsAzUEEtqDE1ibU3RXEU54XTzABWtVcmdR" />
            </div>

            <div className="flex-1 flex flex-col gap-2 md:w-[50%]">
              <div className="flex items-center w-full gap-1 justify-between">
                <span className="font-medium text-[#5C5C5C]">Amount</span>
                <span className="font-medium">- $100</span>
              </div>

              <div className="flex items-center w-full gap-1 justify-between">
                <span className="font-medium">0.7 SOL</span>
                <div className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]">
                  <PiCopy />
                </div>
              </div>

              <div className="flex flex-col mt-4">
                <span className="font-medium text-[#5C5C5C]">Address</span>

                <div className="flex items-center w-full gap-1 justify-between">
                  <span className="font-semibold w-[90%] truncate">
                    5V76DjLwmiLsAzUEEtqDE1ibU3RXEU54XTzABWtVcmdR
                  </span>

                  <div className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]">
                    <PiCopy />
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
