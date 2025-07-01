"use client";

import { useState } from "react";
import Image from "next/image";
import ViewPackageDetails from "@/pageComponent/discover/components/ViewPackageDetails";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import AllFolder from "@/pageComponent/saved_folder/components/AllFolder";

interface PackageCardsProps {
  id?: string;
  display: string;
  description: string;
  title: string;
  platform: string;
  price: number;
  canEdit?: boolean;
  canViewUserPackage?: boolean;
  editComponent?: React.ReactNode;
  viewComponent?: React.ReactNode;
}

const PackageCards = ({
  id,
  description,
  platform,
  display,
  price,
  title,
  canEdit,
  canViewUserPackage = false,
  editComponent,
  viewComponent,
}: PackageCardsProps) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const authentication = useSelector((state: RootState) => state.userToken);

  const handleCardClick = () => {
    if (canViewUserPackage) {
      setIsDialogOpen(true);
    }
  };

  return (
    <>
      <div
        onClick={handleCardClick}
        className={`p-[0.5rem] md:p-[1rem] flex flex-col gap-[0.5rem] border-[#888] border rounded-xl ${
          canViewUserPackage ? "cursor-pointer" : "cursor-default"
        }`}
      >
        <div className="relative h-[200px] rounded-lg">
          <Image
            src={display}
            height={1000}
            width={1000}
            className="h-[200px] object-cover rounded-lg"
            alt={"display"}
          />
          <div className="flex justify-end w-full items-center gap-3 absolute right-2 top-2">
            {viewComponent}
            {canEdit && <>{editComponent}</>}

            {authentication.isAuthenticated && id && canViewUserPackage && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="rounded-full hover:scale-[1.1] p-[5px] flex items-center bg-white cursor-pointer"
              >
                <AllFolder packageId={id} />
              </div>
            )}
          </div>
        </div>

        <div className="flex items-start relative">
          <div className="flex text-nowrap absolute top-0 right-0 gap-2 justify-end items-end">
            <span className="text-[14px]">From</span> ${price.toLocaleString()}
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              {platform === "X" && (
                <Image
                  src={"/icons-twitterx.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
              {platform === "Youtube" && (
                <Image
                  src={"/icons-youtube.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
              {platform === "Instagram" && (
                <Image
                  src={"/icons-instagram.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
              {platform === "Tiktok" && (
                <Image
                  src={"/icons-tiktok.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
            </div>
            <span className="text-[15px] font-medium text-gray-700 dark:text-gray-200">{platform}, {title}</span>
            <span className="text-[#303030] dark:text-[#b2b5b8] line-clamp-2 text-[14px]">
              {description}
            </span>
          </div>
        </div>
      </div>

      <ViewPackageDetails
        open={isDialogOpen}
        canViewUserPackage={canViewUserPackage}
        onOpenChange={setIsDialogOpen}
        id={id}
        socials={platform}
        price={price}
        description={description}
        coverImg={display}
        market={title}
      />
    </>
  );
};

export default PackageCards;
