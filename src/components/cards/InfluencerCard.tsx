"use client";

import Link from "next/link";
import Image from "next/image";
import { UserProfileDataProps } from "../../../utils/type";
import AvatarComp from "@/modules/AvatarComp";
import { PiStarFill } from "react-icons/pi";
import instagram from "../../../public/icons-instagram.svg";
import youtube from "../../../public/icons-youtube.svg";
import tiktok from "../../../public/icons-tiktok.svg";
import twitterx from "../../../public/icons-twitterx.svg";
import { useAppSelector } from "@/store/hooks";

import { GoVerified } from "react-icons/go";

interface InfluencerCardProps {
  influencer: UserProfileDataProps;
}

const platformIcons: { [key: string]: any } = {
  instagram,
  youtube,
  tiktok: tiktok,
  twitter: twitterx,
};

const InfluencerCard = ({ influencer }: InfluencerCardProps) => {
  const {
    _id,
    avatar,
    backdrop,
    profile,
    category,
    socialMedia,
    isActive,
    description,
    verified,
  } = influencer;
  const { id: userId } = useAppSelector((state) => state.auth);
  const isOwnProfile = _id === userId;

  return (
    <Link href={isOwnProfile ? "/profile" : `/user/${_id}`}>
      <div className="bg-[#edecec] dark:bg-[#191919] rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 group h-full flex flex-col">
        <div className="relative h-32 w-full overflow-hidden">
          <Image
            src={backdrop || "/dummy_image.jpg"}
            alt={`${profile?.username}'s backdrop`}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        </div>

        <div className="relative flex-grow flex flex-col p-4 -mt-14 z-10">
          <AvatarComp
            avatar={avatar || "/Profile_avatar_placeholder.png"}
            isActive={isActive}
            className="h-24 w-24 border-4 border-gray-50 dark:border-[#1a1a1a] rounded-full mx-auto"
          />

          <div className="text-center mt-2">
            <h3 className="text-lg font-bold truncate flex items-center justify-center">
              {profile?.firstname} {profile?.lastname}
              {verified && <GoVerified className="text-blue-500 ml-2" />}
            </h3>
            <p className="text-sm text-muted-foreground">@{profile?.username}</p>
          </div>

          <div className="flex items-center justify-center gap-1.5 mt-2">
            <PiStarFill className="text-yellow-500" />
            <span className="font-semibold">{profile?.averageRating === 0 ? profile?.averageRating : profile?.averageRating?.toFixed(1) || "N/A"}</span>
            {/* <span className="text-sm text-muted-foreground">({"_"} reviews)</span> */}
          </div>

          <p className="text-sm text-muted-foreground text-center my-2">
            {description}
          </p>

          <div className="mt-4 flex-grow">
            {category && category.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2">
                {category.slice(0, 3).map((niche) => (
                  <span
                    key={niche}
                    className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                  >
                    {niche}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* {socialMedia && (
            <div className="flex justify-center gap-3 mt-4 pt-4 border-t">
              {Object.entries(socialMedia).map(([platform, link]) =>
                link && platformIcons[platform] ? (
                  <div
                    key={platform}
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(link as string, "_blank");
                    }}
                    className="hover:opacity-75 cursor-pointer"
                  >
                    <Image
                      src={platformIcons[platform]}
                      alt={platform}
                      width={24}
                      height={24}
                    />
                  </div>
                ) : null
              )}
            </div>
          )} */}
        </div>
      </div>
    </Link>
  );
};

export default InfluencerCard;