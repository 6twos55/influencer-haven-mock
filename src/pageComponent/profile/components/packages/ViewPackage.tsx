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
import { PiArrowSquareIn } from "react-icons/pi";

interface ViewPackageProps {
  _id?: string;
  onClose: () => void;
  initial_price: string;
  initial_description: string;
  initial_image: string;
  initial_platform: string;
  initial_category: string;
  initial_duration: number;
  canView: boolean;
}

const ViewPackage = ({
  _id,
  onClose,
  canView,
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
    <>
      {canView && (
        <>
          <Button
            onClick={() => {
              setOpen(true);
            }}
            className="p-2 flex items-center gap-1 text-white border border-[#cccccc25] cursor-pointer rounded-full bg-[#13141eb6] w-fit"
          >
            <span className="text-[12px]">View</span> <PiArrowSquareIn />
          </Button>
        </>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[80%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[70vh]">
          <DialogHeader>
            <DialogTitle>Package Details</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="flex flex-col md:flex-row md:gap-[2rem] gap-[1rem]">
              <div className="relative w-full md:w-[60%] lg:sticky md:top-0 h-[15rem] md:h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg">
                <Image
                  src={packageImage || ""}
                  alt="Package Cover"
                  className="object-cover w-[100%] h-[100%] rounded-lg"
                  height={1000}
                  width={1000}
                />
              </div>

              <div className="w-full md:w-[40%] flex flex-col gap-[1rem] ">
                <div className="flex flex-1 justify-between p-1.5 px-[1rem] rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                  <div className="text-[16px] font-semibold flex items-center gap-2">
                    Platform:
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedPlatform === "X" && (
                      <Image
                        src={"/icons-twitterx.svg"}
                        height={1000}
                        width={1000}
                        className="h-[25px] w-[25px] object-cover"
                        alt={""}
                      />
                    )}
                    {selectedPlatform === "Youtube" && (
                      <Image
                        src={"/icons-youtube.svg"}
                        height={1000}
                        width={1000}
                        className="h-[25px] w-[25px] object-cover"
                        alt={""}
                      />
                    )}
                    {selectedPlatform === "Instagram" && (
                      <Image
                        src={"/icons-instagram.svg"}
                        height={1000}
                        width={1000}
                        className="h-[25px] w-[25px] object-cover"
                        alt={""}
                      />
                    )}
                    {selectedPlatform === "Tiktok" && (
                      <Image
                        src={"/icons-tiktok.svg"}
                        height={1000}
                        width={1000}
                        className="h-[25px] w-[25px] object-cover"
                        alt={""}
                      />
                    )}
                  </div>
                </div>

                <div className="flex flex-1 justify-between p-1.5 px-[1rem] rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                  <div className="text-[16px] font-semibold flex items-center gap-2">
                    Category:
                  </div>
                  <div className="font-light">{selectedCategory}</div>
                </div>

                <div className="flex flex-1 flex-col p-1.5 px-[1rem] rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                  <div className="text-[16px] font-semibold flex items-center gap-2">
                    Description:
                  </div>
                  <div className="font-light">{description}</div>
                </div>

                <div className="flex flex-1 justify-between p-1.5 px-[1rem] rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                  <div className="text-[16px] font-semibold flex items-center gap-2">
                    Price (USD):
                  </div>
                  <div className="font-light">
                    ${priceValue.toLocaleString()}
                  </div>
                </div>
                <div className="flex flex-1 justify-between p-1.5 px-[1rem] rounded-lg border border-[#BCBCBC] dark:border-[#888]">
                  <div className="text-[16px] font-semibold flex items-center gap-2">
                    Delivery Date:
                  </div>
                  <div className="font-light">{selectedDuration}</div>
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
    </>
  );
};

export default ViewPackage;
