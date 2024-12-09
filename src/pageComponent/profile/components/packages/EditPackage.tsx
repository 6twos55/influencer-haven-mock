import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import btc from "../../../../public/blonderedshirt.png";
import { PiCloudArrowDownLight, PiX } from "react-icons/pi";
import DynamicDropdown from "@/modules/DynamicDropdown";
import { noIdCategories } from "@/pageComponent/onboarding/components/ListExport";

const EditPackage = () => {
  const [priceValue, setPriceValue] = useState("");

  const formatCurrency = (inputValue: string) => {
    const numericValue = inputValue.replace(/[^0-9.]/g, "");

    const decimalParts = numericValue.split(".");
    if (decimalParts.length > 1) {
      decimalParts[1] = decimalParts[1].slice(0, 2);
      const limitedValue = decimalParts.join(".");
      return numericValue ? `$${Number(limitedValue).toLocaleString()}` : "";
    }

    return numericValue ? `$${Number(numericValue).toLocaleString()}` : "";
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    setPriceValue(formatCurrency(inputValue));
  };

  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const handlePlatformSelect = (selected: string) => {
    // Prevent selecting already selected platforms
    if (!selectedPlatforms.includes(selected)) {
      setSelectedPlatforms([...selectedPlatforms, selected]);
    }
  };

  const handleRemovePlatform = (platformToRemove: string) => {
    setSelectedPlatforms(
      selectedPlatforms.filter((platform) => platform !== platformToRemove)
    );
  };

  const handleCategorySelect = (selected: string) => {
    console.log("Selected:", selected);
  };
  const handleDurationSelect = (selected: string) => {
    console.log("Selected:", selected);
  };

  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="ghost">Edit Package</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[80%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Add your content packages</DialogTitle>
          <DialogDescription>
            Content packages are listed on your profile and can be purchased by
            brands. Unsure what to charge? iHaven takes a 15% fee.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto ">
          <div className="flex flex-col md:gap-[2rem] gap-[1rem] md:flex-row ">
            {/* <Image
              src={btc}
              height={1000}
              width={1000}
              className="md:w-[40%] md:sticky md:top-0 h-[20rem] object-cover rounded-lg"
              alt={""}
            /> */}
            <div className="md:w-[50%] lg:w-[40%] cursor-pointer md:sticky md:top-0 h-[15rem] lg:h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg">
              <div className="bg-[#f9f0ffb2] dark:bg-[#27212eb2] p-2 w-fit text-primary rounded-full">
                <PiCloudArrowDownLight size={30} />
              </div>{" "}
              <span className="text-[#888] w-fit">
                Upload a package cover photo
              </span>
            </div>

            <div className="md:w-[60%] flex flex-col gap-[1.3rem] ">
              <div className="flex flex-1 flex-col gap-2 ">
                <div className="text-[14px] font-medium">Platform</div>
                {selectedPlatforms.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedPlatforms.map((platform) => (
                      <div
                        key={platform}
                        className="flex capitalize items-center bg-gray-200 dark:bg-slate-900 px-2 py-1 rounded-md"
                      >
                        {platform}
                        <div
                          onClick={() => handleRemovePlatform(platform)}
                          className="ml-2 cursor-pointer text-red-500 hover:text-red-700"
                        >
                          <PiX />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <DynamicDropdown
                  placeholder="Choose Platform"
                  options={["instagram", "tiktok", "twitter", "youtube"].filter(
                    (platform) => !selectedPlatforms.includes(platform)
                  )}
                  onSelect={handlePlatformSelect}
                />
              </div>

              <div className="flex flex-1  flex-col gap-2 ">
                <div className="text-[14px] font-medium">Category</div>
                <DynamicDropdown
                  placeholder="Choose Category"
                  options={noIdCategories}
                  onSelect={handleCategorySelect}
                />
              </div>

              <div className="flex flex-1 flex-col gap-2 ">
                <div className="text-[14px] font-medium">Description</div>
                <textarea
                  placeholder="Package description..."
                  className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-2 ">
                <div className="text-[14px] font-medium">Price (USD)</div>
                <Input
                  placeholder="Add pricing"
                  value={priceValue}
                  onChange={handleChange}
                />
              </div>
              <div className="flex flex-1  flex-col gap-2 ">
                <div className="text-[14px] font-medium">Duration</div>
                <DynamicDropdown
                  placeholder="Choose Duration"
                  options={["1 day", "4 Days", "1 Week", "2 Weeks", "1 Month", "2 Months", "4 Months", "6 Months"]}
                  onSelect={handleDurationSelect}
                />
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="md:flex nd:items-end md:justify-end ">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditPackage;
