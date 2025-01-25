import React, { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  MdDescription,
  MdCategory,
  MdTextSnippet,
  MdAttachMoney,
  MdTimer,
} from "react-icons/md";

interface ViewPackageProps {
  _id?: string;
  onClose: () => void;
  initial_price: string;
  initial_description: string;
  initial_image: string;
  initial_platform: string;
  initial_category: string;
  initial_duration: string;
}

const ViewPackage = ({
  _id,
  onClose,
  initial_price,
  initial_description,
  initial_image,
  initial_platform,
  initial_category,
  initial_duration,
}: ViewPackageProps) => {
  const [priceValue, setPriceValue] = useState(initial_price);
  const [description, setDescription] = useState(initial_description);
  const [packageImage, setPackageImage] = useState<string | null>(
    initial_image
  );
  const [selectedPlatform, setSelectedPlatform] = useState(initial_platform);
  const [selectedCategory, setSelectedCategory] = useState(initial_category);
  const [selectedDuration, setSelectedDuration] = useState(initial_duration);
  const [open, setOpen] = useState(false);

  const resetToInitialValues = useCallback(() => {
    setPriceValue(initial_price);
    setDescription(initial_description);
    setPackageImage(initial_image);
    setSelectedPlatform(initial_platform);
    setSelectedCategory(initial_category);
    setSelectedDuration(initial_duration);
  }, [
    initial_price,
    initial_description,
    initial_image,
    initial_platform,
    initial_category,
    initial_duration,
  ]);

  useEffect(() => {
    if (open) {
      resetToInitialValues();
    }
  }, [open, resetToInitialValues]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <div className="p-2 flex items-center gap-1 text-white border border-[#cccccc25] cursor-pointer rounded-full bg-[#13141eb6] w-fit">
          <span className="text-[12px]">View</span> <MdDescription />
        </div>
      </DialogTrigger>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[70%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[70vh]">
        <DialogHeader>
          <DialogTitle>Package Details</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="flex flex-col md:gap-[2rem] gap-[1rem] md:flex-row ">
            <div className="md:w-[50%] relative lg:w-[40%] md:sticky md:top-0 h-[15rem] lg:h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg">
              <Image
                src={packageImage || ""}
                alt="Package Cover"
                fill
                className="object-cover rounded-lg"
              />
            </div>

            <div className="md:w-[60%] w-full flex flex-col gap-[1.3rem] ">
              <div className="flex flex-1 flex-col gap-2 p-1.5 rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                <div className="text-[14px] font-medium flex items-center gap-2">
                  Platform
                </div>
                <div className="pl-6">{selectedPlatform}</div>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-1.5 rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                <div className="text-[14px] font-medium flex items-center gap-2">
                  Category
                </div>
                <div className="pl-6">{selectedCategory}</div>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-1.5 rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                <div className="text-[14px] font-medium flex items-center gap-2">
                  Description
                </div>
                <div className="pl-6">{description}</div>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-1.5 rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                <div className="text-[14px] font-medium flex items-center gap-2">
                  Price (USD)
                </div>
                <div className="pl-6">{priceValue.toLocaleString()}</div>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-1.5 rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                <div className="text-[14px] font-medium flex items-center gap-2">
                  Duration
                </div>
                <div className="pl-6">{selectedDuration}</div>
              </div>
            </div>
          </div>
        </div>
        <DialogFooter className="md:flex md:items-end md:justify-end ">
          <DialogClose asChild>
            <Button>Ok</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ViewPackage;
