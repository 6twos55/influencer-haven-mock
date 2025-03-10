"use client";

import { useState, useEffect } from "react";
import { Select } from "antd";
import { Button } from "@/components/ui/button";
import Input from "@/modules/Input";
import apiRequest from "../../../utils/apiRequest";
import { coinOptions, categories } from "../onboarding/components/ListExport";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { isValidInput, validateInputs } from "../../../utils/validation";
import { CoinOption, PaymentData, ValidationErrors } from "../../../utils/type";
import { PiArrowRight, PiCheck, PiCopy, PiInfo, PiTimer } from "react-icons/pi";
import QRCode from "react-qr-code";
import Image from "next/image";

export const PackageOrderPage = () => {
  const localstorageFunction = () => {
    const savedStep =
      typeof window !== "undefined" ? localStorage.getItem("orderStep") : null;
    return savedStep ? Number(savedStep) : 1;
  };

  const [currentStep, setCurrentStep] = useState<number>(
    localstorageFunction()
  );
  const platform = "Instagram";
  const category = "Reels";
  const price = 300;
  const [description, setDescription] = useState("");
  const [selectedCoin, setSelectedCoin] = useState<CoinOption | null>(
    coinOptions[0]
  );
  const [paymentMethod, setPaymentMethod] = useState<string>(
    localStorage.getItem("paymentMethod") ?? ""
  );
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [isAmountCopied, setIsAmountCopied] = useState(false);
  const [isAddressCopied, setIsAddressCopied] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [loading, setLoading] = useState(false);

  const { toast } = useToast();
  const router = useRouter();
  const steps = [
    "Package details",
    "Description",
    "Offer Preview",
    "Select Payment Method",
    "Choose Asset",
    "Send Deposit",
  ];

  const handleSelectCoin = (value: string) => {
    const selected =
      coinOptions.find((coin) => coin.value === value) || coinOptions[0];
    setSelectedCoin(selected);
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleDescriptionSubmit = () => {
    try {
      // const errors = validateInputs({ description });
      // const requiredFields = ["description"];

      // if (!isValidInput(errors, requiredFields)) {
      //   setError(errors);
      //   return;
      // }

      // setError({});
      setLoading(true);

      toast({
        title: "Success",
        description: "Description set successfully!",
      });

      handleNext();
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentMethod = (choice: string) => {
    setPaymentMethod(choice);
    localStorage.setItem("paymentMethod", choice);
    handleNext();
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
          description: `${
            paymentData?.pay_amount ?? price
          } Copied to clipboard`,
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
          description: `Copied to clipboard`,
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

  const handleOrderSubmit = () => {
    try {
      setLoading(true);

      if (typeof window !== "undefined") {
        localStorage.removeItem("orderStep");
        localStorage.removeItem("paymentMethod");
        setCurrentStep(0);
      }

      setOrderComplete(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (currentStep > 0 && currentStep <= steps.length) {
      if (typeof window !== "undefined") {
        localStorage.setItem("orderStep", String(currentStep));
      }
    }
  }, [currentStep, steps.length]);

  return (
    <main className="flex relative items-center justify-center">
      <div className="fixed pointer-events-none inset-0 z-0">
        <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
        <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
      </div>

      <div className="flex w-full items-start justify-center mt-5 sm:mt-8 h-[90dvh] z-20">
        <div className="flex w-full sm:w-[80%] lg:w-[57%] xl:w-[42%] gap-6 sm:gap-8 md:gap-10 items-start justify-center flex-col p-3.5 md:p-0">
          {currentStep > 0 && currentStep <= steps.length && (
            <section className="w-full flex items-center gap-2 sm:gap-3">
              <p className="text-[13px] sm:text-sm leading-none">
                {currentStep}/{steps.length}
              </p>

              <div className="flex w-full h-3 sm:h-4 rounded-xl bg-gray-300 transition-all duration-1000">
                <span
                  className="h-3 sm:h-4 rounded-xl bg-primary transition-all duration-1000"
                  style={{
                    width: `${(100 / steps.length) * currentStep}%`,
                  }}
                ></span>
              </div>
            </section>
          )}

          {currentStep === 1 && (
            <div className="flex flex-col gap-8 sm:gap-10 w-full">
              <header className="flex flex-col gap-4 sm:gap-[18px]">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Instagram Reel for Alex
                </h1>
                <p className="text-red-500 text-sm sm:text-base leading-snug">
                  Make sure that both parties have agreed before sending this
                  package order
                </p>
              </header>

              <div className="flex flex-col gap-6">
                <span className="flex flex-col gap-1">
                  <p className="text-sm sm:text-base">Platform</p>

                  <Input placeholder={platform} disabled />
                </span>

                <span className="flex flex-col gap-1">
                  <p className="text-sm sm:text-base">Category</p>

                  <Input placeholder={category} disabled />
                </span>

                <span className="flex flex-col gap-1">
                  <p className="text-sm sm:text-base">Price</p>

                  <Input placeholder={"$" + price} disabled />
                </span>
              </div>

              <Button
                onClick={handleNext}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Continue"
                )}
              </Button>
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex flex-col gap-8 sm:gap-10 w-full">
              <header className="flex flex-col gap-4 sm:gap-[18px]">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Add Description
                </h1>
                <p className="text-red-500 text-sm sm:text-base leading-snug">
                  Make sure that both parties have agreed before sending this
                  package order
                </p>
              </header>

              <div className="flex flex-col gap-6">
                <span className="flex flex-col gap-2">
                  <p className="text-sm sm:text-base">Description or Caption</p>
                  <textarea
                    placeholder="Can you provide the specifics of this request? How many posts or photos are required? What will the influencer be expected to produce? For example, one Instagram video showcasing our product to your audience."
                    className="h-60 sm:h-72 rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-sm sm:text-base border border-[#BCBCBC] dark:border-[#888]"
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </span>
              </div>

              <Button
                onClick={handleDescriptionSubmit}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Continue"
                )}
              </Button>
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex flex-col gap-4 w-full mb-8">
              <header>
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Offer Preview
                </h1>
              </header>

              <div className="py-4 mb-1 sm:mb-2 border-t border-[#C6C6C6] dark:border-[#888] flex items-center gap-2 justify-center flex-col">
                <div className="flex flex-col gap-6 md:gap-10 bg-gray-100 dark:bg-[#1a1a1a] py-4 sm:py-6 lg:py-10 px-6 sm:px-10 lg:px-14 rounded-xl h-full w-full">
                  <div className="grid grid-cols-2 gap-7 md:gap-10 xl:gap-12">
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Platform
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        Instagram
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Category
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        Reel
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Duration
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        2 days
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">Price</p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        $300
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Quantity
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        1
                      </h3>
                    </span>
                  </div>

                  <div className="flex flex-col gap-2">
                    <p className="text-xs md:text-sm text-gray-500">
                      Description
                    </p>
                    <p className="text-xs md:text-sm font-medium">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleNext}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Continue"
                )}
              </Button>
            </div>
          )}

          {currentStep === 4 && (
            <div className="flex flex-col gap-10 sm:gap-14 md:gap-16 lg:gap-20 w-full">
              <header>
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Select Payment Method
                </h1>
              </header>

              <div className="flex flex-col gap-2">
                <span className="flex items-center justify-center w-full flex-col-reverse gap-4 sm:flex-row">
                  <Button
                    disabled
                    onClick={() => handlePaymentMethod("crypto")}
                    className="dark:bg-[#13141e] bg-[#F9F9F9] hover:bg-[#F9F9F9] text-black dark:text-white overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center"
                  >
                    <div className="font-medium md:text-xl items-center flex text-center justify-center flex-1">
                      Pay with Wallet Balance
                    </div>
                    <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                      <PiArrowRight color="white" />
                    </div>
                  </Button>

                  <Button
                    onClick={() => handlePaymentMethod("crypto")}
                    className="dark:bg-[#13141e] bg-[#F9F9F9] hover:bg-[#F9F9F9] text-black dark:text-white overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center"
                  >
                    <div className="font-medium md:text-xl items-center flex text-center justify-center flex-1">
                      Pay with Crypto
                    </div>
                    <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                      <PiArrowRight color="white" />
                    </div>
                  </Button>
                </span>

                <span className="flex gap-1 items-center">
                  <PiInfo className="text-blue-400" />
                  <p className="text-sm leading-[0]">Coming soon</p>
                </span>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="flex flex-col gap-8 sm:gap-[44px] w-full">
              <header>
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Choose Asset
                </h1>
              </header>

              <div className="flex flex-col gap-[85px] w-full">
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
                  defaultValue={coinOptions[0].value}
                />

                <span className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm sm:text-base">
                      Amount:
                    </span>
                    <span className="text-[#5C5C5C] dark:text-white font-medium text-base">
                      ${price ? price.toFixed(2) : 0}
                    </span>
                  </div>
                </span>
              </div>

              <Button
                onClick={handleNext}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Continue"
                )}
              </Button>
            </div>
          )}

          {currentStep === 6 && (
            <div className="flex flex-col gap-8 sm:gap-[44px] w-full">
              <header>
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Send Deposit
                </h1>
              </header>

              <div className="flex flex-col gap-[85px] w-full md:py-6">
                <div className="flex w-full flex-col items-center md:flex-row gap-14 md:gap-12">
                  <div className="flex justify-center items-center">
                    <QRCode
                      value={
                        paymentData?.pay_address ??
                        "u361eVy1WbFp9yeYE2wME2dhCmrp3A2b"
                      }
                    />
                  </div>

                  <div className="flex-1 flex flex-col gap-2 sm:gap-5 sm:w-[75%] md:w-[50%]">
                    <span className="flex flex-col gap-2">
                      <div className="flex items-center w-full gap-1 justify-between">
                        <span className="font-medium text-[#5C5C5C]">
                          Amount
                        </span>
                        <span className="font-medium">
                          - ${paymentData?.price_amount ?? price}
                        </span>
                      </div>

                      <div className="flex items-center w-full gap-1 justify-between">
                        <span className="font-medium text-lg uppercase">
                          {paymentData?.pay_amount ?? price / 30}{" "}
                          {paymentData?.network ?? selectedCoin?.labelText}
                        </span>
                        <div
                          onClick={() =>
                            handleAmountCopy(
                              paymentData?.pay_amount ?? price / 30
                            )
                          }
                          className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]"
                        >
                          {isAmountCopied ? <PiCheck /> : <PiCopy />}
                        </div>
                      </div>
                    </span>

                    <span className="flex flex-col mt-4 min-w-0 gap-2">
                      <span className="font-medium text-[#5C5C5C]">
                        Address
                      </span>

                      <div className="flex items-center w-full gap-5 justify-between">
                        <span className="font-semibold flex-1 break-all">
                          {paymentData?.pay_address
                            ? `${paymentData.pay_address.slice(
                                0,
                                20
                              )}...${paymentData.pay_address.slice(-5)}`
                            : "u361eVy1WbFp9yeYE2wME2dhCmrpjskjdkljskj3A2b"}
                        </span>

                        <div
                          onClick={() => {
                            handleAddressCopy(
                              paymentData?.pay_address ??
                                "u361eVy1WbFp9yeYE2wME2dhCmrp3A2b"
                            );
                          }}
                          className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5]"
                        >
                          {isAddressCopied ? <PiCheck /> : <PiCopy />}
                        </div>
                      </div>
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleOrderSubmit}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "I have made payment"
                )}
              </Button>
            </div>
          )}

          {orderComplete && (
            <div className="flex flex-col gap-8 sm:gap-[44px] w-full mt-2">
              <header className="flex flex-col gap-3 sm:gap-5 text-center">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Processing Payment
                </h1>
                <p className="text-gray-400 text-sm sm:text-base">
                  Your payment is currently pending. This will take a few
                  minutes to complete
                </p>
              </header>

              <div className="flex justify-center my-12">
                <Image
                  src={"/processing.svg"}
                  alt="Payment processing img"
                  width={300}
                  height={300}
                  quality={100}
                />
              </div>

              <Button
                onClick={() => {
                  router.replace("/");
                }}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  "Go back to home"
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
