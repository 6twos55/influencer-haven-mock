"use client";

import { useState, useEffect } from "react";
import { Select } from "antd";
import { Button } from "@/components/ui/button";
import Input from "@/modules/Input";
import apiRequest from "../../../utils/apiRequest";
import {
  coinOptions,
  categories,
  platformOptions,
  ValueCategories,
} from "../onboarding/components/ListExport";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { isValidInput, validateInputs } from "../../../utils/validation";
import { CoinOption, ValidationErrors } from "../../../utils/type";
import { PiCloudArrowDownLight } from "react-icons/pi";
import DynamicDropdown from "@/modules/DynamicDropdown";

export const CustomOfferPage = () => {
  const localstorageFunction = () => {
    const savedStep =
      typeof window !== "undefined" ? localStorage.getItem("offerStep") : null;
    return savedStep ? Number(savedStep) : 1;
  };
  const [currentStep, setCurrentStep] = useState<number>(
    localstorageFunction()
  );
  const [platform, setPlatform] = useState<string | null>("Any");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [productImage, setProductImage] = useState(null);
  const [description, setDescription] = useState("");
  const [selectedCoin, setSelectedCoin] = useState<CoinOption | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [timer, setTimer] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [priceValue, setPriceValue] = useState("");

  const [value, setValue] = useState("");

  const { toast } = useToast();
  const router = useRouter();
  const steps = [
    "Offer details",
    "Product image upload",
    "Description",
    "Send Offer",
  ];

  const handlePlatformSelect = (selected: string) => {
    setPlatform(selected);
  };

  const handleSelectCoin = (value: string) => {
    const selected = coinOptions.find((coin) => coin.value === value) || null;
    setSelectedCoin(selected);
  };

  useEffect(() => {
    if (currentStep > 0 && currentStep <= steps.length) {
      localStorage.setItem("offerStep", String(currentStep));
    }
  }, [currentStep, steps.length]);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleDetailsSubmit = () => {
    try {
      const errors = validateInputs({ selectedCategory, priceValue });
      const requiredFields = ["selectedCategory", "priceValue"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }

      setError({});
      setLoading(true);

      toast({
        title: "Success",
        description: "Details upload successful!",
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

  const handleProductImageSubmit = () => {
    try {
      // const errors = validateInputs({ category, price });
      // const requiredFields = ["category", "price"];

      // if (!isValidInput(errors, requiredFields)) {
      //   setError(errors);
      //   return;
      // }

      // setError({});
      setLoading(true);

      toast({
        title: "Success",
        description: "Product image upload successful!",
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

  const handleOfferSubmit = () => {
    try {
      // const errors = validateInputs({ category, price });
      // const requiredFields = ["category", "price"];

      // if (!isValidInput(errors, requiredFields)) {
      //   setError(errors);
      //   return;
      // }

      // setError({});
      setLoading(true);

      toast({
        title: "Success",
        description: "Offer sent successfully!",
      });

      if (typeof window !== "undefined") {
        localStorage.removeItem("offerStep");
      }

      router.replace("/profile");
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

  return (
    <main className="flex relative items-center justify-center">
      <div className="fixed pointer-events-none inset-0 z-0">
        <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
        <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
      </div>

      <div className="flex w-full items-start justify-center mt-5 sm:mt-8 h-[90dvh] z-50">
        <div className="flex w-full gap-6 sm:gap-8 md:gap-10 sm:w-[80%] md:w-[60%] lg:w-[45%] xl:w-[35%] items-start justify-center flex-col p-3.5 md:p-0">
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

          {currentStep === 1 && (
            <div className="flex flex-col gap-8 sm:gap-10">
              <header className="flex flex-col gap-4 sm:gap-[18px]">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Custom Offer for Alex
                </h1>
                <p className="text-red-500 text-sm sm:text-base leading-snug">
                  Make sure that both parties have agreed before creating your
                  custom order before paying
                </p>
              </header>

              <div className="flex flex-col gap-6">
                <span className="flex flex-col gap-1">
                  <p className="text-sm sm:text-base">Platform</p>

                  <DynamicDropdown
                    placeholder="Choose Platform"
                    options={platformOptions}
                    onChange={(value) => setSelectedPlatform(value)}
                    error={error.selectedPlatform}
                  />
                </span>

                <span className="flex flex-col gap-1">
                  <p className="text-sm sm:text-base">Category</p>
                  <DynamicDropdown
                    options={ValueCategories}
                    placeholder="Choose an option"
                    onChange={(value) => setSelectedCategory(value)}
                    disableSelectItem={(value) => value !== "Crypto"}
                    error={error.selectedCategory}
                  />
                </span>

                <span className="flex flex-col gap-1">
                  <p className="text-sm sm:text-base">Price</p>
                  <Input
                    placeholder="Price (USD)"
                    type="number"
                    value={price}
                    required
                    onChange={(e) => setPrice(e.target.value)}
                    error={error.price}
                  />
                </span>
              </div>

              <Button
                onClick={handleDetailsSubmit}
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
            <div className="flex flex-col gap-8 sm:gap-10">
              <header className="flex flex-col gap-4 sm:gap-[18px]">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Upload Product Image
                </h1>
                <p className="text-red-500 text-sm sm:text-base leading-snug">
                  Make sure that both parties have agreed before creating your
                  custom order before paying
                </p>
              </header>

              <div className="my-2 md:my-5 px-1 cursor-pointer h-[18rem] sm:h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg">
                <div className="bg-[#f9f0ffb2] dark:bg-[#27212eb2] p-2 w-fit text-primary rounded-full">
                  <PiCloudArrowDownLight size={30} />
                </div>
                <span className="text-[#888] text-sm sm:text-base">
                  Upload a package cover photo
                </span>
              </div>

              <Button
                onClick={handleProductImageSubmit}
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
            <div className="flex flex-col gap-8 sm:gap-10">
              <header className="flex flex-col gap-4 sm:gap-[18px]">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Add Description
                </h1>
                <p className="text-red-500 text-sm sm:text-base leading-snug">
                  Make sure that both parties have agreed before creating your
                  custom order before paying
                </p>
              </header>

              <div className="flex flex-col gap-6">
                <span className="flex flex-col gap-2">
                  <p className="text-sm sm:text-base">Description or Caption</p>
                  <textarea
                    placeholder="Can you provide the specifics of this request? How many posts or photos are required? What will the influencer be expected to produce? For example, one TikTok video showcasing our product to your audience."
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

          {currentStep === 4 && (
            <div className="flex flex-col gap-8 sm:gap-[44px]">
              <header className="flex flex-col gap-4 sm:gap-[18px]">
                <h1 className="font-bold text-lg sm:text-xl lg:text-2xl">
                  Send Offer
                </h1>
                <p className="dark:text-gray-300 text-sm sm:text-base leading-snug">
                  Your payment will be held for 48 hours. If Alex declines the
                  offer, the amount will be added to your iHaven wallet balance.
                </p>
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
                />

                <span className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm sm:text-base">
                      Total
                    </span>
                    <span className="text-[#5C5C5C] dark:text-white font-medium text-[13px] sm:text-sm">
                      ${price ? parseInt(price).toFixed(2) : 0}
                    </span>
                  </div>
                </span>
              </div>

              <Button
                onClick={handleOfferSubmit}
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
        </div>
      </div>
    </main>
  );
};
