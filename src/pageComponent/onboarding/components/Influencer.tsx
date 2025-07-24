"use client";

import React, { useEffect, useRef, useState } from "react";
import { Radio, Select } from "antd";
import { Button } from "@/components/ui/button";
import { PiArrowLeft, PiCheck, PiCopy, PiInfo, PiLock } from "react-icons/pi";
import QRCode from "react-qr-code";
import Verify from "../../../../public/verify.svg";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import apiRequest from "../../../../utils/apiRequest";
import { coinOptions, categories } from "./ListExport";
import { CoinOption, PaymentData } from "../../../../utils/type";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser } from "@/store/slice/authSlice";
import { setToken } from "@/store/slice/userTokenSlice";
import { useSearchParams } from "next/navigation";

import instagramIcon from "../../../../public/icons-instagram.svg";
import tiktokIcon from "../../../../public/icons-tiktok.svg";
import twitterIcon from "../../../../public/icons-twitterx.svg";
import youtubeIcon from "../../../../public/icons-youtube.svg";
import { RootState } from "@/store";

interface InfluencerProps {
  goBack: () => void;
  onComplete: () => void;
}

const platforms = [
  { name: "Youtube", icon: youtubeIcon },
  { name: "Instagram", icon: instagramIcon },
  { name: "X (Twitter)", icon: twitterIcon },
  { name: "Tiktok", icon: tiktokIcon },
];

const Influencer = ({ goBack, onComplete }: InfluencerProps) => {
  const searchParams = useSearchParams();
  const userData = useAppSelector((state: RootState) => state.auth);

  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Crypto");
  const [loading, setLoading] = useState(false);
  const [selectedGender, setSelectedGender] = useState<
    "female" | "male" | "ratherNotSay" | null
  >(null);
  const [selectedCoin, setSelectedCoin] = useState<CoinOption | null>(null);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [isAmountCopied, setIsAmountCopied] = useState(false);
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const localstorageFunction = () => {
    const savedStep =
      typeof window !== "undefined"
        ? localStorage.getItem("influencerStep")
        : null;
    return savedStep ? Number(savedStep) : 1;
  };

  const [currentStep, setCurrentStep] = useState<number>(1);

  useEffect(() => {
    const influencerOnboarding = searchParams.get("influencerOnboarding");

    if (influencerOnboarding === "true") {
      if (userData.profile.gender === "") {
        setCurrentStep(1);
      } else if (
        !userData.socialMedia.instagram &&
        !userData.socialMedia.tiktok &&
        !userData.socialMedia.twitter &&
        !userData.socialMedia.youtube
      ) {
        setCurrentStep(2);
      } else if (userData.category.length === 0) {
        setCurrentStep(3);
      } else {
        setCurrentStep(localstorageFunction());
      }
    } else {
      setCurrentStep(localstorageFunction());
    }
  }, [userData, searchParams]);
  const [timeLeft, setTimeLeft] = useState(15 * 60);
  const [isTimeActive, setIsTimeActive] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [isConfirmPaymentImg, setIsConfirmPaymentImg] = useState(false);

  const { toast } = useToast();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const steps = [
    "Gender",
    "Social Media",
    "Category",
    "Choose asset",
    "Send Deposit",
    "Successful",
  ];

  useEffect(() => {
    if (currentStep > 0 && currentStep <= steps.length) {
      if (typeof window !== "undefined") {
        localStorage.setItem("influencerStep", String(currentStep));
      }
    }
  }, [currentStep, steps.length]);

  useEffect(() => {
    const setSocialSelected = searchParams.get("isSocialSelected");

    if (setSocialSelected === "socialSelected") {
      handleStepNavigation(2);
    }
  }, [searchParams]);

  const handleStepNavigation = (action: number | "next" | "prev"): void => {
    if (typeof action === "number") {
      if (action >= 1 && action <= steps.length) {
        setCurrentStep(action);
      }
    } else if (action === "next") {
      if (currentStep < steps.length) {
        setCurrentStep((prev) => prev + 1);
      }
    } else if (action === "prev") {
      if (currentStep > 1) {
        setCurrentStep((prev) => prev - 1);
      }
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
        handleStepNavigation("next");
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update gender.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Error occurred while updating gender. Please try again.",
        variant: "destructive",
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
        handleStepNavigation("next");
      } else {
        toast({
          title: "Error",
          description:
            response.message || "Failed to update social media platforms.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Error occurred while updating platforms. Please try again.",
        variant: "destructive",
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
        handleStepNavigation("next");
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to update category.",
          variant: "destructive",
        });
        handleStepNavigation("next");
      }
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Error occurred while updating category. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const startCountdown = () => {
    setIsTimeActive(true);
    setTimeLeft(15 * 60);
  };

  useEffect(() => {
    if (!setIsTimeActive) return;

    intervalRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(intervalRef.current as NodeJS.Timeout);
          setIsTimeActive(false);
          toast({
            title: "Error",
            description: "Payment address expired. Please try again.",
            variant: "destructive",
          });
          handleStepNavigation(4);

          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [setIsTimeActive]);

  const handleCoinSubmit = async () => {
    if (!selectedCoin) {
      toast({ description: "Please select a coin." });
      return;
    }

    const payload = { currency: selectedCoin.labelText, method: "crypto" };

    setLoading(true);
    try {
      const response = await apiRequest("POST", "/payment/subscribe", payload);

      if (response.success) {
        toast({ title: "Success", description: "Coin selected successfully!" });
        startCountdown();
        handleStepNavigation("next");

        setPaymentData(response.data);
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to process coin selection.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Error occurred while selecting coin. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    setLoading(true);
    try {
      const response = await apiRequest("GET", "/payment/subscribe/confirm");
      handleStepNavigation("next");

      if (response.success) {
        toast({
          title: "Success",
          description: "Payment confirmed successfully!",
        });
        setIsConfirmPaymentImg(true);
      } else if (response.status === 422) {
        handleStepNavigation(4);

        toast({
          title: "Error",
          description: response.message || "Payment expired.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to confirm payment.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description:
          "Error occurred while confirming payment. Please try again.",
        variant: "destructive",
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
          description: `${paymentData?.pay_address.slice(
            0,
            20
          )}...${paymentData?.pay_address.slice(-5)} Copied to clipboard`,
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

  const GoToHome = async () => {
    onComplete();
    router.replace("/");

    const userDataResponse = await apiRequest("GET", "/user");

    if (userDataResponse.success) {
      const updatedUserData = { ...userDataResponse.data, isAuthenticated: true };
      dispatch(setUser(updatedUserData));
      dispatch(setToken({ ...updatedUserData, isAuthenticated: true }));

      // Mark influencer setup as complete
      await apiRequest("PATCH", "/setup", { isProfileComplete: { influencerSet: true } });
    }
  };

  return (
    <div className="flex items-center justify-center md:h-[90dvh] overflow-auto w-full">
      {currentStep === 1 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex-col gap-3 flex w-full">
            <div
              onClick={goBack}
              className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
            >
              <PiArrowLeft />
            </div>
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              {`What's your gender?`}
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
          <Button
            className="w-full py-[1.5rem]"
            onClick={handleGenderSubmit}
            disabled={loading}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
          </Button>
        </div>
      )}

      {currentStep === 2 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex flex-col">
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway md:mt-0 mt-[2rem]">
              What social media influencer are you?
            </span>
            <span className="text-[#5C5C5C]">
              You can select more than one.
            </span>
          </div>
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
                  <Image
                    className={`w-8 h-8 object-cover border p-1 rounded-full 
                  ${
                    selectedPlatforms.includes(platform.name)
                      ? "border-primary"
                      : "border-[#888]"
                  }`}
                    src={platform.icon}
                    height={1000}
                    width={1000}
                    alt={platform.name}
                  />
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
            className="w-full py-[1.5rem]"
            onClick={handlePlatformSubmit}
            disabled={loading}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
          </Button>
        </div>
      )}

      {currentStep === 3 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="flex-col gap-3 flex w-full">
            <div
              onClick={() => {
                handleStepNavigation("prev");
              }}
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
            className="w-full py-[1.5rem]"
            disabled={loading}
            onClick={handleCategorySubmit}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
          </Button>
        </div>
      )}

      {currentStep === 4 && (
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
              onClick={() => {
                handleStepNavigation("prev");
              }}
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
          <Button
            className="w-full py-[1.5rem]"
            disabled={loading}
            onClick={handleCoinSubmit}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Next step"}
          </Button>
          <span className="text-[#ff4343] text-[13px] items-start gap-1 flex">
            <PiInfo size={20} />
            Note: User should send the exact amount shown on screen, if user
            sends less than required amount contact support.
          </span>
        </div>
      )}

      {currentStep === 5 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[70%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
          <div className="w-full flex items-center md:gap-[1.5rem] gap-[0.5rem] mb-[2rem]">
            <div className="flex gap-2 items-center">
              <div
                onClick={() => {
                  handleStepNavigation("prev");
                }}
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

              <div className="flex flex-col mt-4">
                <span className="font-medium text-[#5C5C5C]">
                  Payment address will expire in
                </span>

                {isTimeActive && (
                  <span className="font-semibold w-[90%]">
                    00:{formatTime(timeLeft)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <Button className="w-full py-[1.5rem]" onClick={handleConfirmPayment}>
            I have made payment
          </Button>
        </div>
      )}

      {currentStep === 6 && (
        <div className="flex w-full md:gap-[1.5rem] gap-[1rem] md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          {isConfirmPaymentImg ? (
            <Image
              src={Verify}
              alt="verify"
              width={1000}
              height={1000}
              priority
              className="w-[10rem] h-[10rem] object-cover"
            />
          ) : (
            <Image
              src={"/processing.svg"}
              alt="Payment processing img"
              width={1000}
              height={1000}
              className="w-[10rem] h-[10rem] object-cover"
              priority
            />
          )}
          <span className="font-bold text-xl md:text-3xl text-center lg:text-4xl font-raleway">
            {isConfirmPaymentImg ? "Payment Confirmed!" : "Payment Processing..."}
            <br />
            Welcome to Influencer Haven.
          </span>

          <Button className="w-full py-[1.5rem]" onClick={GoToHome}>
            Continue to Home page
          </Button>
        </div>
      )}
    </div>
  );
};

export default Influencer;
