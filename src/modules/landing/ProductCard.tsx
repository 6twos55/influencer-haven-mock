"use client";

import Image from "next/image";
import AllFolder from "@/pageComponent/saved_folder/components/AllFolder";
import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import dummyPic from "../../../public/dummy_image.jpg";
import { useState } from "react";
import ViewPackageDetails from "@/pageComponent/discover/components/ViewPackageDetails";
import { usePathname } from "next/navigation";
import Link from "next/link";
import AvatarComp from "../AvatarComp";
import UnAuthenticatedDialog from "../UnAuthenticatedDialog";

interface ProductCardProps {
  id?: string;
  createdById?: string;
  avatar?: string;
  name: string;
  username: string;
  coverImg: string;
  socials: string;
  price: number;
  market: string;
  description: string;
  width?: string;
  isActive?: boolean;
  removeContent?: () => void;
}

export default function ProductCard({
  id,
  createdById,
  avatar,
  name,
  username,
  coverImg,
  socials,
  price,
  market,
  description,
  width = "w-[260px] md:w-[350px]",
  isActive,
  removeContent,
}: ProductCardProps) {
  const authentication = useSelector((state: RootState) => state.userToken);
  const userData = useSelector((state: RootState) => state.auth);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAuthenticatedDialogOpen, setIsAuthenticatedDialogOpen] =
    useState(false);
  const pathname = usePathname();

  const handleCardClick = () => {
    if (authentication.isAuthenticated === true) {
      setIsDialogOpen(true);
    } else {
      setIsAuthenticatedDialogOpen(true);
    }
  };

  const handleRemoveContent = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (removeContent) {
      removeContent();
    }
  };

  return (
    <>
      <div
        onClick={handleCardClick}
        className={`${width} cursor-pointer h-full mr-2 sm:mr-4 p-2 md:p-[10px] flex-shrink-0 border-2 border-[#ccc] hover:border-[#ccc]/50 dark:hover:border-[#999]/30 dark:border-[#999]/50 hover:transition rounded-2xl sm:rounded-[22px]`}
      >
        <div
          className="w-full h-52 bg-cover bg-center relative rounded-xl"
          style={{ backgroundImage: `url(${coverImg || dummyPic})` }}
        >
          <div
            className="absolute inset-0 h-full rounded-xl"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 0, 0, 0.611), transparent 30%)",
            }}
          ></div>

          <div className="relative text-white p-2 sm:py-[10px] sm:px-[14px] h-full w-full rounded-2xl flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <Link
                href={
                  userData.id === createdById
                    ? { pathname: "/profile" }
                    : { pathname: `/user/${createdById}` }
                }
              >
                <div
                  className="flex gap-2 items-center group hover:scale-[1.02] transition-transform duration-100 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <AvatarComp
                    avatar={avatar}
                    isActive={isActive}
                    className="group-hover:scale-[1.1] transition-transform duration-200"
                  />

                  <div>
                    <h6 className="font-[500] text-[12.5px] sm:text-[13.5px] md:text-sm group-hover:underline">
                      {name}
                    </h6>
                    <p className="text-[10px] sm:text-[11px] leading-none md:leading-snug tracking-widest group-hover:underline">
                      @{username}
                    </p>
                  </div>
                </div>
              </Link>

              {pathname.startsWith("/saved_folder/") && (
                <div
                  onClick={handleRemoveContent}
                  className="rounded-full hover:scale-[1.1] px-[8px] py-[2px] text-[12px] text-[#db1a1a] flex items-center bg-white cursor-pointer"
                >
                  Remove
                </div>
              )}
              {authentication.isAuthenticated &&
                id &&
                createdById !== userData.id &&
                !pathname.startsWith("/saved_folder/") && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-full hover:scale-[1.1] p-[5px] flex items-center bg-white cursor-pointer"
                  >
                    <AllFolder packageId={id} />
                  </div>
                )}
            </div>
          </div>
        </div>

        <div className="p-1 md:p-2 pb-1">
          <span className="flex justify-between items-center mb-2 dark:text-gray-200">
            <div className="flex items-center gap-2">
              {socials === "X" && (
                <Image
                  src={"/icons-twitterx.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
              {socials === "Youtube" && (
                <Image
                  src={"/icons-youtube.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
              {socials === "Instagram" && (
                <Image
                  src={"/icons-instagram.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
              {socials === "Tiktok" && (
                <Image
                  src={"/icons-tiktok.svg"}
                  height={1000}
                  width={1000}
                  className="h-[25px] w-[25px] object-cover"
                  alt={""}
                />
              )}
            </div>
            <p className="text-[12px] sm:text-[13.5px] md:text-[14.5px] font-bold text-nowrap">
              from ${price.toLocaleString()}
            </p>
          </span>

          {socials.length > 0 && (
            <p className="text-gray-700 dark:text-gray-200 text-xs sm:text-[13px] mb-[6px] sm:mb-2">
              {socials}, {market}
            </p>
          )}

          <p className="my-1 text-[11.6px] line-clamp-2 sm:text-[13.5px] text-[#303030] dark:text-[#b2b5b8]">
            {description}
          </p>
        </div>  
      </div>

      <ViewPackageDetails
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        id={id}
        createdById={createdById}
        avatar={avatar}
        name={name}
        username={username}
        coverImg={coverImg}
        socials={socials}
        price={price}
        market={market}
        description={description}
        isActive={isActive}
      />
      <UnAuthenticatedDialog
        open={isAuthenticatedDialogOpen}
        onOpenChange={setIsAuthenticatedDialogOpen}
      />
    </>
  );
}
