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
import { useEffect, useState, useCallback } from "react";
import { useToast } from "@/hooks/use-toast";
import { InfluencerReviewsProps } from "../../../../utils/type";
import apiRequest from "../../../../utils/apiRequest";
import AllFolder from "@/pageComponent/saved_folder/components/AllFolder";
import { usePathname, useRouter } from "next/navigation";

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
  const authentication = useSelector((state: RootState) => state.userToken);
  const localstorageFunction = () => {
    const savedStep =
      typeof window !== "undefined" ? localStorage.getItem("orderStep") : null;
    return savedStep ? Number(savedStep) : 1;
  };

  const [currentStep, setCurrentStep] = useState<number>(
    localstorageFunction()
  );
  const { toast } = useToast();
  const [reviews, setReviews] = useState<InfluencerReviewsProps[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);
  const router = useRouter();

  const pathname = usePathname();

  const fetchReviews = useCallback(
    async (createdById: string | undefined) => {
      if (!createdById) return;
      setLoadingReviews(true);
      try {
        const response = await apiRequest(
          "GET",
          `/rate/reviews/${createdById}`
        );
        setReviews(response?.data?.results);
      } catch (err) {
        toast({
          title: "Error",
          description: `Failed to fetch reviews, ${err}`,
          variant: "destructive",
        });
      } finally {
        setLoadingReviews(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    if (open && createdById) {
      fetchReviews(createdById);
    }
  }, [open, createdById, fetchReviews]);

  const handleClearLocalStore = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("orderStep");
      localStorage.removeItem("paymentMethod");
      localStorage.removeItem("orderNote");
      setCurrentStep(1);
    }
  };
  const handleCancelStoreAndRoute = () => {
    handleClearLocalStore();
    router.push(`/package-order/${id}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="h-[100dvh] xs:h-[90vh] sm:h-[80vh] md:max-w-[90%] lg:max-w-[75%] max-h-[100dvh] md:max-h-[80vh] p-0 flex flex-col">
        <DialogHeader className="p-6 flex-row items-center gap-4 border-b dark:border-[#888]">
          <DialogTitle>Package Details</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 min-h-0 scrollable">
          <div className="flex flex-col gap-6 md:flex-row">
            <div className="md:w-[60%] relative space-y-6">
              <Image
                src={coverImg || "/dummy_image.jpg"}
                alt="cover_Img"
                width={1000}
                height={1000}
                className="rounded-lg object-cover w-full h-[40vh] md:h-[45vh]"
              />
              <div className="absolute top-1 right-4">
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

                {userData.accountType === "influencing" ||
                userData.id === createdById ? null : (
                  <div className="space-y-3">
                    <Button
                      onClick={handleCancelStoreAndRoute}
                      className="w-full bg-[#9333EA] hover:bg-[#7928CA]"
                    >
                      Book now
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
                <div className="flex flex-col w-full md:w-[50%] gap-6">
                  <div className="flex w-full items-center gap-2">
                    <div className="flex items-center w-full justify-between ">
                      <h3 className="text-lg font-semibold">Reviews</h3>
                      {reviews && reviews.length >= 1 && (
                        <Button size={"sm"} asChild variant="link">
                          <Link href={`/user/${createdById}#reviews`}>
                            View All
                          </Link>
                        </Button>
                      )}
                    </div>
                    {loadingReviews && (
                      <span className="text-sm text-[#888]">Loading...</span>
                    )}
                  </div>
                  <div className="space-y-4">
                    {!reviews && (
                      <div className="text-sm text-muted-foreground flex items-center gap-3">
                        <AvatarComp
                          avatar=""
                          isActive={false}
                          className="group-hover:scale-[1.1] transition-transform duration-200"
                        />
                        <p>Couldn't fetch reviews</p>
                      </div>
                    )}
                    {reviews && reviews.length === 0 && !loadingReviews && (
                      <div className="text-sm text-muted-foreground">
                        No reviews yet.
                      </div>
                    )}
                    {reviews &&
                      reviews.slice(0, 1).map((review, i) => (
                        <div key={i} className="space-y-2">
                          <div
                            className="flex gap-2 items-center group hover:scale-[1.02] transition-transform duration-100 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                          >
                            <AvatarComp
                              avatar={review.createdBy.avatar}
                              isActive={review.createdBy.isActive}
                              className="group-hover:scale-[1.1] transition-transform duration-200"
                            />

                            <div>
                              <h6 className="font-[500] text-[12.5px] sm:text-[13.5px] md:text-sm group-hover:underline">
                                {review.createdBy.profile.firstname}{" "}
                                {review.createdBy.profile.lastname}
                              </h6>
                              <p className="text-[10px] sm:text-[11px] leading-none md:leading-snug tracking-widest group-hover:underline">
                                @{review.createdBy.profile.username}
                              </p>
                            </div>
                          </div>
                          <div className="flex">
                            <RenderStars rating={review.rating} />
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {review.message}
                          </p>
                          <span className="text-[12px] text-[#888] text-muted-foreground">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="flex flex-col w-full md:w-[50%] gap-6">
                  <h3 className="text-lg font-semibold">Creator</h3>

                  <div className="flex-1 flex flex-col gap-2 border dark:border-[#888] rounded-lg p-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AvatarComp
                          avatar={avatar}
                          isActive={isActive}
                          className="group-hover:scale-[1.1] transition-transform duration-200"
                        />
                        <div className="">
                          <span className="font-medium line-clamp-1">
                            {name}
                          </span>
                          <div className="text-sm line-clamp-1 text-[#888]">
                            @{username}
                          </div>
                        </div>
                      </div>
                      <Button
                        asChild
                        size={"sm"}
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
