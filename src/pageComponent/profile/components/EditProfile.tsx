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
import { Button } from "@/components/ui/button";
import btc from "../../../../public/blonderedshirt.png";
import Image from "next/image";
import {
  PiPencilSimple,
  PiYoutubeLogoFill,
  PiInstagramLogoFill,
  PiXLogoFill,
  PiTiktokLogoFill,
  PiCheckCircleFill,
  PiLock,
  PiCheck,
} from "react-icons/pi";
import Input from "@/modules/Input";
import { categories } from "@/pageComponent/onboarding/components/ListExport";

const EditProfile = () => {
  const platforms = [
    { name: "Youtube", icon: <PiYoutubeLogoFill /> },
    { name: "Instagram", icon: <PiInstagramLogoFill /> },
    { name: "X (Twitter)", icon: <PiXLogoFill /> },
    { name: "Tiktok", icon: <PiTiktokLogoFill /> },
  ];

  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("Crypto");

  const handleSelect = (platformName: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformName)
        ? prev.filter((name) => name !== platformName)
        : [...prev, platformName]
    );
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

  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="ghost">Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[80%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="relative flex justify-center items-center ">
            <Image
              src={btc}
              height={1000}
              alt={""}
              width={1000}
              className="rounded-lg w-full  object-cover h-[18vh] bg-[#D9D9D9] dark:bg-[#13141E]"
            />
            <div className="absolute top-2 left-2 text-white bg-[#0000003d] px-2 py-[2px] text-[13px] rounded-full">
              Edit your backdrop picture
            </div>
            <div className="p-2 dark:border dark:border-[#cccccc25] cursor-pointer rounded-full bg-[#D9D9D9] dark:bg-[#13141E] absolute right-2 top-2 w-fit">
              <PiPencilSimple />
            </div>
          </div>

          <div className="flex items-center -mt-10 justify-center ">
            <div className="relative w-fit">
              <Image
                src={btc}
                height={1000}
                width={1000}
                className="h-[5rem] w-[5rem] object-cover rounded-full "
                alt={""}
              />
              <div className="p-2 dark:border dark:border-[#cccccc25] cursor-pointer rounded-full bg-[#D9D9D9] dark:bg-[#13141E] absolute right-0 top-0 w-fit">
                <PiPencilSimple />
              </div>
            </div>
          </div>

          <div className="flex gap-3 flex-1 flex-col md:flex-row ">
            <div className="flex flex-1 flex-col gap-2 ">
              <div className="text-[14px] font-medium">First Name</div>
              <Input placeholder="e.g John" />
            </div>

            <div className="flex flex-1  flex-col gap-2 ">
              <div className="text-[14px] font-medium">Last Name</div>
              <Input placeholder="e.g Doe" />
            </div>

            <div className="flex flex-1  flex-col gap-2 ">
              <div className="text-[14px] font-medium">Username</div>
              <Input placeholder="e.g @Melly" />
            </div>
          </div>

          <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Description</div>
            <textarea
              className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]"
              placeholder="Tell us who you are, what you do and how you do it."
            />
          </div>

          <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Choose Platform</div>
            <div className="flex gap-2 flex-col md:flex-row md:flex-wrap">
              {platforms.map((item, index) => (
                <div
                  key={index}
                  className={`rounded-lg p-2 cursor-pointer px-2.5 flex-1 md:flex-none md:w-[250px] relative border flex items-center justify-between ${
                    selectedPlatforms.includes(item.name)
                      ? "border-[#BCBCBC] dark:border-primary"
                      : "border-[#BCBCBC] py-3 dark:border-[#888]"
                  }`}
                  onClick={() => handleSelect(item.name)}
                >
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <span className="text-[14px]">{item.name}</span>
                  </div>
                  {selectedPlatforms.includes(item.name) ? (
                    <Button
                      variant="ghost"
                      onClick={(e: React.MouseEvent) => {
                        e.stopPropagation();
                      }}
                      className="text-[13px] mr-4"
                    >
                      Verify
                    </Button>
                  ) : (
                    <div className="text-[14px] text-primary">Select</div>
                  )}
                  <div
                    className={`transition absolute top-0 right-0 p-[5px] rounded-bl-lg rounded-tr-[7px] ${
                      selectedPlatforms.includes(item.name)
                        ? "bg-primary flex"
                        : "hidden"
                    }`}
                  >
                    {selectedPlatforms.includes(item.name) && (
                      <PiCheck color="white" size={10} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Choose Categories</div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isSelected = selectedCategory.includes(category.name);
                const isCrypto = category.name === "Crypto";

                return (
                  <div
                    key={category.id}
                    onClick={() => toggleCategory(category.name)}
                    className={`flex relative items-center px-[3rem] justify-center border ${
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

export default EditProfile;
