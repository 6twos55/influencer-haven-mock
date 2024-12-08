import React, { useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger, 
  DialogClose 
} from "@/components/ui/dialog";
import { Select, Space } from "antd";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import { PiCloudArrowDownLight } from "react-icons/pi";
import { noIdCategories } from "@/pageComponent/onboarding/components/ListExport";

const CreatePackage = () => {
  const [priceValue, setPriceValue] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);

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

  const platformOptions = [
    { value: 'instagram', label: 'Instagram' },
    { value: 'tiktok', label: 'TikTok' },
    { value: 'twitter', label: 'Twitter' },
    { value: 'youtube', label: 'YouTube' }
  ];

  const categoryOptions = noIdCategories.map(category => ({
    value: category,
    label: category
  }));

  const durationOptions = [
    { value: '1 day', label: '1 Day' },
    { value: '4 Days', label: '4 Days' },
    { value: '1 Week', label: '1 Week' },
    { value: '2 Weeks', label: '2 Weeks' },
    { value: '1 Month', label: '1 Month' },
    { value: '2 Months', label: '2 Months' },
    { value: '4 Months', label: '4 Months' },
    { value: '6 Months', label: '6 Months' }
  ];

  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="ghost">Create Package</Button>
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
                <Select
                  style={{ width: '100%' }}
                  placeholder="Choose Platform"
                  onChange={(value) => setSelectedPlatform(value)}
                  options={platformOptions}
                />
              </div>

              <div className="flex flex-1  flex-col gap-2 ">
                <div className="text-[14px] font-medium">Category</div>
                <Select
                  style={{ width: '100%' }}
                  placeholder="Choose Category"
                  onChange={(value) => console.log("Selected:", value)}
                  options={categoryOptions}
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
                <Select
                  style={{ width: '100%' }}
                  placeholder="Choose Duration"
                  onChange={(value) => console.log("Selected:", value)}
                  options={durationOptions}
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

export default CreatePackage;