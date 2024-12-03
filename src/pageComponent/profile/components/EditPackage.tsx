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
import {
  PiYoutubeLogoFill,
  PiInstagramLogoFill,
  PiXLogoFill,
  PiTiktokLogoFill,
  PiCheck,
  PiCloudArrowDownLight,
} from "react-icons/pi";
import DynamicDropdown from "@/modules/DynamicDropdown";

const EditPackage = () => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const platforms = [
    { name: "Youtube", icon: <PiYoutubeLogoFill /> },
    { name: "Instagram", icon: <PiInstagramLogoFill /> },
    { name: "X (Twitter)", icon: <PiXLogoFill /> },
    { name: "Tiktok", icon: <PiTiktokLogoFill /> },
  ];
  const handleSelect = (selected: string) => {
    console.log("Selected:", selected);
  };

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
          <div className="flex flex-col gap-[1rem] md:flex-row ">
            {/* <Image
              src={btc}
              height={1000}
              width={1000}
              className="md:w-[40%] md:sticky md:top-0 h-[20rem] object-cover rounded-lg"
              alt={""}
            /> */}
            <div className="md:w-[40%] cursor-pointer md:sticky md:top-0 h-[20rem] border-dashed border border-[#BCBCBC] dark:border-[#888] flex items-center gap-2 justify-center flex-col rounded-lg">
              <div className="bg-[#f9f0ffb2] dark:bg-[#27212eb2] p-2 w-fit text-primary rounded-full">
                <PiCloudArrowDownLight size={30} />
              </div>{" "}
              <span className="text-[#888] w-fit">Upload a package cover photo</span>
            </div>

            <div className="md:w-[60%] flex flex-col gap-[1.3rem] ">
              <div className="flex flex-1  flex-col gap-2 ">
                <div className="text-[14px] font-medium">Choose Platform</div>
                <DynamicDropdown
                  placeholder="Choose Platform"
                  options={["Instagram", "Tiktok", "Twitter", "Youtube"]}
                  onSelect={handleSelect}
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
                <Input placeholder="Add pricing" />
              </div>
            </div>
          </div>
          {/* <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Question</div>
            <Input placeholder="e.g how long will it take you to deliver?" />
          </div>
          <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Answer</div>
            <textarea className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]" />
          </div> */}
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
