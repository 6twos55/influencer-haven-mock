"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { IoBookmarkOutline } from "react-icons/io5";
import { RenderStars } from "@/modules/RenderRating";
import AvatarComp from "@/modules/AvatarComp";
import Link from "next/link";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface ViewPackageDetailsProps {
  open: boolean;
  canViewUserPackage?: boolean;
  onOpenChange: (open: boolean) => void;
  id?: string;
  createdById?: string;
  avatar?: string;
  name?: string;
  username?: string;
  coverImg?: string;
  socials?: string;
  price?: number;
  market?: string;
  description?: string;
  isActive?: boolean;
}

interface Review {
  author: string;
  rating: number;
  date: string;
  content: string;
}

const reviews: Review[] = [
  {
    author: "Albert Roland",
    rating: 5,
    date: "Nov 23, 2024",
    content:
      "Sandy made me a great design. I'm glad I hired her, because I would have never been able to do something like this. I will use her again for future projects",
  },
  {
    author: "Anita Henry",
    rating: 5,
    date: "Nov 23, 2024",
    content:
      "Sandy made me a great design. I'm glad I hired her, because I would have never been able to do something like this. I will use her again for future projects",
  },
];

export default function ViewPackageDetails({
  open,
  onOpenChange,
  canViewUserPackage,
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
  isActive,
}: ViewPackageDetailsProps) {
  const userData = useSelector((state: RootState) => state.auth);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[75%] max-h-[100dvh] md:max-h-[80vh] p-0">
        <DialogHeader className="p-6 flex-row items-center gap-4 border-b dark:border-[#888]">
          <DialogTitle>Package Details</DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto flex flex-col gap-6 p-6">
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="md:w-[60%] space-y-6">
              <Image
                src={coverImg || "/dummy_image.jpg"}
                alt="cover_Img"
                width={1000}
                height={1000}
                className="rounded-lg object-cover w-full h-[40vh] md:h-[45vh]"
              />
            </div>

            <div className="flex flex-col md:w-[40%] gap-6">
              <div className="md:col-span-2 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Platform</span>
                    <span className="font-medium">{socials}</span>
                  </div>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Category</span>
                    <span className="font-medium">{market}</span>
                  </div>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Price</span>
                    <span className="font-medium">
                      ${(price ?? 0).toLocaleString()}
                    </span>
                  </div>
                  <div className="border-b dark:border-[#888] w-full"></div>

                  <div className="space-y-2 flex flex-col">
                    <h3 className="font-semibold">Description</h3>
                    <p className="text-[14px] text-[#888]">{description}</p>
                  </div>
                </div>

                {userData.id === createdById ? null : (
                  <div className="space-y-3">
                    <Button
                      asChild
                      className="w-full bg-[#9333EA] hover:bg-[#7928CA]"
                    >
                      <Link href={`/package-order/${id}`}>Book now</Link>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {!canViewUserPackage && (
            <>
              <div className="border-b dark:border-[#888] w-full"></div>

              <div className="flex gap-6 items-start flex-col-reverse md:flex-row">
                <div className="flex flex-col md:w-[50%] gap-6">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold">Reviews</h3>
                    <RenderStars rating={4.9} />
                    <span className="font-medium">4.9</span>
                    <span className="text-sm text-[#888]">(159)</span>
                  </div>
                  <div className="space-y-4">
                    {reviews.slice(0, 1).map((review, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{review.author}</h4>
                          <span className="text-sm text-[#888] text-muted-foreground">
                            {review.date}
                          </span>
                        </div>
                        <div className="flex">
                          <RenderStars rating={review.rating} />
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {review.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col w-full md:w-[50%] gap-6">
                  <div className="flex-1 flex flex-col gap-2 border dark:border-[#888] rounded-lg p-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AvatarComp
                          avatar={avatar}
                          isActive={isActive}
                          className="group-hover:scale-[1.1] transition-transform duration-200"
                        />
                        <div className="">
                          <span className="font-medium">{name}</span>
                          <div className="text-sm text-[#888]">@{username}</div>
                        </div>
                      </div>
                      <Button
                        className="rounded-full"
                        variant="ghost"
                        size="icon"
                      >
                        <IoBookmarkOutline className="text-[18px]" />
                      </Button>
                    </div>
                    <div className="flex items-end justify-between">
                      <div className="flex flex-col">
                        <p className="text-sm text-muted-foreground mt-1">
                          {socials}, {market}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <RenderStars rating={4.9} />
                          <span className="text-sm font-medium ml-1">4.9</span>
                        </div>
                      </div>

                      <Button
                        asChild
                        className="bg-black hover:bg-black/90 dark:bg-white dark:text-black text-white"
                      >
                        <Link href={`/user/${createdById}`}>View Profile</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
