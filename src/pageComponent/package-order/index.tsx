"use client";

import { useState, useEffect } from "react";
import { Select } from "antd";
import { Button } from "@/components/ui/button";
import apiRequest from "../../../utils/apiRequest";
import { coinOptions } from "../onboarding/components/ListExport";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import {
  CoinOption,
  PaymentData,
  SinglePackageData,
} from "../../../utils/type";
import {
  PiArrowRight,
  PiCheck,
  PiCopy,
  PiInfo,
  PiArrowLeft,
  PiX,
} from "react-icons/pi";
import QRCode from "react-qr-code";
import Image from "next/image";
import AvatarComp from "@/modules/AvatarComp";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";

export const PackageOrderPage = () => {
  const localstorageFunction = () => {
    const savedStep =
      typeof window !== "undefined" ? localStorage.getItem("orderStep") : null;
    return savedStep ? Number(savedStep) : 1;
  };

  const [currentStep, setCurrentStep] = useState<number>(
    localstorageFunction()
  );
  const [note, setNote] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("orderNote") || "";
    }
    return "";
  });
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
  const [orderId, setOrderId] = useState("");
  const [packageData, setPackageData] = useState<SinglePackageData | null>(
    null
  );

  const params = useParams();
  const router = useRouter();
  const id = params.id;
  const { toast } = useToast();

  const steps = [
    "Package details",
    "note",
    "Package Preview",
    "Select Payment Method",
    "Choose Asset",
    "Send Deposit",
  ];

  const fetchSinglePackage = async () => {
    try {
      const response = await apiRequest(
        "GET",
        `/package/${id}?includeUser=true`
      );
      setPackageData(response.data);
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to fetch package data, ${err}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const initializeData = async () => {
    await Promise.all([fetchSinglePackage()]);
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      initializeData();
    }
    return () => {
      mounted = false;
    };
  }, []);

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

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleClearLocalStore = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("orderStep");
      localStorage.removeItem("paymentMethod");
      localStorage.removeItem("orderNote");
      setCurrentStep(1);
    }
  };
  const handleCancelOrder = () => {
    handleClearLocalStore();
    router.back();
  };

  const handleCreateOrder = async () => {
    try {
      const payload = {
        packageId: id,
        note: note,
      };
      setLoading(true);
      const response = await apiRequest("POST", "/order", payload);
      if (response.success) {
        handleNext();
        toast({
          title: "Success",
          description: response.message,
        });
        setOrderId(response.data.orderId);
      } else {
        toast({
          title: "Error",
          description: response.message || response.errorMessage,
          variant: "destructive",
        });
      }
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
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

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
          description: `${paymentData?.pay_amount ?? ""} Copied to clipboard`,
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

  const handlePaymentOrder = async () => {
    if (!selectedCoin) {
      toast({ description: "Please select a coin." });
      return;
    }
    const payload = { currency: selectedCoin.labelText, method: "crypto" };
    if (!id) {
      toast({
        title: "Error",
        description: "Invalid package ID.",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      const response = await apiRequest(
        "POST",
        `/order/pay/${orderId}`,
        payload
      );

      if (response.success) {
        setPaymentData(response.data);
        handleNext();
        toast({
          title: "Success",
          description: response.message,
        });
      } else {
        toast({
          title: "Error",
          description: response.message,
          variant: "destructive",
        });
      }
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

  const handlePaymentSubmit = async () => {
    try {
      setLoading(true);
      const payload = { method: "solana" };
      const response = await apiRequest(
        "GET",
        `/order/confirm/${orderId}`,
        payload
      );

      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        setOrderComplete(true);
        handleNext();
      } else {
        toast({
          title: "Error",
          description: response.message,
          variant: "destructive",
        });
        setOrderComplete(false);
      }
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
    if (typeof window !== "undefined") {
      localStorage.setItem("orderNote", note);
    }
  }, [note]);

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

              <div className="flex w-full h-2 sm:h-3 rounded-xl bg-gray-300 transition-all duration-1000">
                <span
                  className="h-2 sm:h-3 rounded-xl bg-primary transition-all duration-1000"
                  style={{
                    width: `${(100 / steps.length) * currentStep}%`,
                  }}
                ></span>
              </div>
              <div
                onClick={handleClearLocalStore}
                className="bg-[#D9D9D9] inline-block text-[12px] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-2 py-1"
              >
                Restart
              </div>
            </section>
          )}

          {currentStep === 1 && (
            <div className="flex flex-col gap-8 sm:gap-10 w-full">
              <header className="flex flex-col gap-2">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Place order on this package
                </h1>
              </header>

              {loading ? (
                <div className="flex flex-col gap-6">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <span className="flex justify-between items-center">
                    <p className="text-sm sm:text-base">Influencer Info</p>

                    <Link
                      className="flex items-center gap-2 hover:underline"
                      href={`/user/${packageData?.createdBy?._id}`}
                    >
                      <AvatarComp
                        avatar={packageData?.createdBy?.avatar || ""}
                      />
                      <span className="font-medium">
                        @{packageData?.createdBy?.profile.username}
                      </span>
                    </Link>
                  </span>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <span className="flex justify-between items-center">
                    <p className="text-sm sm:text-base">Platform</p>
                    <span className="font-medium">
                      {packageData?.platform || ""}
                    </span>
                  </span>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <span className="flex justify-between items-center">
                    <p className="text-sm sm:text-base">Category</p>
                    <span className="font-medium">
                      {packageData?.createdBy?.category || ""}
                    </span>
                  </span>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <span className="flex justify-between items-center">
                    <p className="text-sm sm:text-base">Price</p>
                    <span className="font-medium">
                      ${(packageData?.price ?? 0).toLocaleString()}
                    </span>
                  </span>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <span className="flex justify-between items-center">
                    <p className="text-sm sm:text-base">Delivery Date</p>
                    <span className="font-medium">
                      {packageData?.duration}{" "}
                      {packageData?.duration === 1 ? "Day" : "days"}
                    </span>
                  </span>
                </div>
              )}

              <div className="flex items-center gap-4 w-full">
                <Button
                  onClick={handleCancelOrder}
                  className="py-5 sm:py-[1.5rem] flex-1 text-sm sm:text-base font-semibold"
                  variant="destructive"
                >
                  Cancel Order
                </Button>
                <Button
                  onClick={handleNext}
                  className="py-5 sm:py-[1.5rem] flex-1 text-sm sm:text-base font-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "Continue"
                  )}
                </Button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="flex flex-col gap-8 sm:gap-10 w-full">
              <div
                onClick={handlePrevious}
                className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
              >
                <PiArrowLeft />
              </div>
              <header className="flex flex-col gap-2">
                <div className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Add Note{" "}
                  <span className="text-[14px] text-[#d1831c]">(Optional)</span>
                </div>
                <span className="text-[14px] text-[#888] font-medium">
                  Can you provide the specifics of this request? How many posts
                  or photos are required? What will the influencer be expected
                  to produce? For example, one Instagram video showcasing our
                  product to your audience.
                </span>
              </header>
              <textarea
                placeholder="Write a note..."
                className="h-60 sm:h-72 rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-sm sm:text-base border border-[#BCBCBC] dark:border-[#888]"
                onChange={(e) => setNote(e.target.value)}
                value={note}
              />

              <div className="flex items-center gap-4 w-full">
                <Button
                  onClick={handleCancelOrder}
                  className="py-5 sm:py-[1.5rem] flex-1 text-sm sm:text-base font-semibold"
                  variant="destructive"
                >
                  Cancel Order
                </Button>
                <Button
                  onClick={handleNext}
                  className="py-5 sm:py-[1.5rem] flex-1 text-sm sm:text-base font-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "Continue"
                  )}
                </Button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex flex-col gap-4 w-full mb-8">
              <div
                onClick={handlePrevious}
                className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
              >
                <PiArrowLeft />
              </div>
              <header>
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Package Preview
                </h1>
              </header>

              {loading ? (
                <div className="flex flex-col gap-6 md:gap-10 bg-gray-100 dark:bg-[#1a1a1a] py-4 sm:py-6 lg:py-10 px-6 sm:px-10 lg:px-14 rounded-xl h-full w-full">
                  <div className="grid grid-cols-2 gap-7 md:gap-10 xl:gap-12">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  {note === "" ? null : <Skeleton className="h-20 w-full" />}
                </div>
              ) : (
                <div className="flex flex-col gap-6 md:gap-10 bg-gray-100 dark:bg-[#1a1a1a] py-4 sm:py-6 lg:py-10 px-6 sm:px-10 lg:px-14 rounded-xl h-full w-full">
                  <div className="grid grid-cols-2 gap-7 md:gap-10 xl:gap-12">
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Influencer Info
                      </p>
                      <Link
                        className="flex items-center gap-2 hover:underline"
                        href={`/user/${packageData?.createdBy?._id}`}
                      >
                        <AvatarComp
                          avatar={packageData?.createdBy?.avatar || ""}
                        />
                        <h3 className="text-[15px] md:text-base font-semibold">
                          @{packageData?.createdBy?.profile.username}
                        </h3>
                      </Link>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Platform
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        {packageData?.platform}
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Category
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        {packageData?.createdBy?.category}
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">
                        Delivery Date
                      </p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        {packageData?.duration}{" "}
                        {packageData?.duration === 1 ? "Day" : "days"}
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">Price</p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        ${(packageData?.price ?? 0).toLocaleString()}
                      </h3>
                    </span>
                    <span className="flex flex-col gap-1">
                      <p className="text-xs md:text-sm text-gray-500">Date</p>
                      <h3 className="text-[15px] md:text-base font-semibold">
                        {formattedDate}
                      </h3>
                    </span>
                  </div>
                  {note === "" ? null : (
                    <div className="flex flex-col gap-2">
                      <p className="text-xs md:text-sm text-gray-500">
                        Your Note
                      </p>
                      <p className="text-xs md:text-sm font-medium">{note}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-4 w-full">
                <Button
                  onClick={handleCancelOrder}
                  className="py-5 sm:py-[1.5rem] flex-1 text-sm sm:text-base font-semibold"
                  variant="destructive"
                >
                  Cancel Order
                </Button>
                <Button
                  onClick={handleCreateOrder}
                  className="py-5 sm:py-[1.5rem] flex-1 text-sm sm:text-base font-semibold"
                  disabled={loading}
                >
                  {loading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "Create Order"
                  )}
                </Button>
              </div>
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
              <div className="flex items-center gap-2">
                <div
                  onClick={handlePrevious}
                  className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
                >
                  <PiArrowLeft />
                </div>
                <header>
                  <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                    Choose Asset
                  </h1>
                </header>
              </div>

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

                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#888] text-sm">
                      Amount to pay:
                    </span>
                    <span className="dark:text-white font-semibold ">
                      ${(packageData?.price ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#888] text-sm">
                      To be payed to:
                    </span>
                    <span className="dark:text-white font-semibold ">
                      {packageData?.createdBy?.profile.username}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handlePaymentOrder}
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
              <div className="flex items-center gap-2">
                <div
                  onClick={handlePrevious}
                  className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
                >
                  <PiArrowLeft />
                </div>
                <header>
                  <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                    Send Deposit
                  </h1>
                </header>
              </div>

              <div className="flex flex-col gap-[85px] w-full md:pb-6 ">
                <div className="flex w-full flex-col items-center md:flex-row gap-14 md:gap-12">
                  <div className="flex justify-center items-center">
                    <QRCode value={paymentData?.pay_address ?? ""} />
                  </div>

                  <div className="flex-1 flex flex-col gap-2 sm:gap-5 sm:w-[75%] md:w-[50%]">
                    <span className="flex flex-col gap-2">
                      <div className="flex items-center w-full gap-1 justify-between">
                        <span className="font-medium text-[#5C5C5C]">
                          Amount
                        </span>
                        <span className="font-medium">
                          - ${(packageData?.price ?? 0).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex items-center w-full gap-1 justify-between">
                        <span className="font-medium text-lg uppercase">
                          {paymentData?.pay_amount ?? ""}
                          {paymentData?.currency ?? selectedCoin?.labelText}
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
                    </span>
                  </div>
                </div>
              </div>

              <Button
                onClick={handlePaymentSubmit}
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

          {currentStep === 7 && (
            <div className="flex flex-col gap-8 sm:gap-[44px] w-full mt-2">
              <div className="flex justify-center my-12">
                {orderComplete ? (
                  <Image
                    src={"/verify.svg"}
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
              </div>
              <header className="flex flex-col gap-3 sm:gap-5 text-center">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  {orderComplete ? "Order Complete" : "Payment Processing"}
                </h1>
                <p className="text-gray-400 text-sm sm:text-base">
                  {orderComplete
                    ? "Your order has been successfully completed."
                    : "Please wait while we process your payment."}
                </p>
              </header>

              <Button
                onClick={() => {
                  setLoading(true);
                  handleCancelOrder();
                }}
                className="py-5 sm:py-[1.5rem] text-sm sm:text-base font-semibold"
                disabled={loading}
              >
                {loading ? <LoaderCircle className="animate-spin" /> : "OK"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
