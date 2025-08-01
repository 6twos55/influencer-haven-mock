"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useState, useEffect, useRef, useCallback } from "react";
import btc from "../../../public/blonderedshirt.png";
import {
  PiStarFill,
  PiHeart,
  PiShare,
  PiChartLineDown,
  PiChartLineUp,
  PiPencilSimple,
} from "react-icons/pi";
import FaqTiles from "@/modules/landing/FaqTiles";
import Header from "@/modules/Header";
import { RatingRow, RenderStars, ReviewCard } from "@/modules/RenderRating";
import instagram from "../../../public/icons-instagram.svg";
import youtube from "../../../public/icons-youtube.svg";
import tiktoc from "../../../public/icons-tiktok.svg";
import twitterx from "../../../public/icons-twitterx.svg";
import { profilePropsComponent } from "../../../utils/type";
import PackageCards from "@/components/cards/PackageCards";
import { Loading } from "../../modules/Loading";
import EditProfile from "@/pageComponent/profile/components/EditProfile";
import CreateFAQ from "@/pageComponent/profile/components/FAQ/CreateFAQ";
import EditFAQ from "@/pageComponent/profile/components/FAQ/EditFAQ";
import CreatePackage from "@/pageComponent/profile/components/packages/CreatePackage";
import EditPackage from "@/pageComponent/profile/components/packages/EditPackage";
import ViewPackage from "@/pageComponent/profile/components/packages/ViewPackage";
import PaginationComp from "@/modules/PaginationComp";
import EmptyState from "@/modules/EmptyState";
import { PiPackage } from "react-icons/pi";
import { PiChatCircleText } from "react-icons/pi";
import apiRequest from "../../../utils/apiRequest";
import AvatarComp from "@/modules/AvatarComp";
import CreateReview from "@/pageComponent/profile/components/CreateReview";
import { Star } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

const UserProfileComponent = ({
  owned,
  userData,
  packages,
  getFaqs,
  closeFunc,
  fetchPackages,
  fetchFaqs,
  fetchUser,
  canEdit,
  packagePaginationData,
  pageChange,
  loading,
  messageLoading,
  error,
  messageStarter,
  getInfluencerRateInfo,
  fetchInfluencerRateInfo,
  paginationReviewsData,
  getInfluencerReviews,
  pageChangeReviews,
  fetchInfluencerReviews,
}: profilePropsComponent) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedFaqId, setSelectedFaqId] = useState<string | null>(null);
  const [selectedFaq, setSelectedFaq] = useState<{
    faqId: string;
    question: string;
    answer: string;
  } | null>({ faqId: "", question: "", answer: "" });
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const storeUserData = useSelector((state: RootState) => state.auth) || null;

  useEffect(() => {
    if (descriptionRef.current) {
      setIsOverflowing(
        descriptionRef.current.scrollHeight >
          descriptionRef.current.clientHeight
      );
    }
  }, [userData?.description]);

  const handleFaqEdit = useCallback(
    (faqId: string, question: string, answer: string) => {
      setSelectedFaq({ faqId, question, answer });
      setSelectedFaqId(faqId);
      setIsEditDialogOpen(true);
    },
    []
  );

  const handleCloseEditDialog = useCallback(() => {
    setIsEditDialogOpen(false);
    setSelectedFaqId(null);
    fetchFaqs?.();
  }, [fetchFaqs]);

  const ratingCounts = Object.values(
    getInfluencerRateInfo?.ratingDistribution || {}
  ).reverse();

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  const SocialMediaIcons = () => (
    <div className="flex gap-2 bg-[#ebebeb] p-0.5  items-center rounded-lg dark:bg-[#2f3149]">
      {userData?.accountType === "influencing" && userData?.socialMedia && (
        <>
          {userData.socialMedia.instagram && (
            <Image
              src={instagram}
              height={1000}
              width={1000}
              className="h-[25px] w-[25px] object-cover"
              alt="instagram"
            />
          )}
          {userData.socialMedia.youtube && (
            <Image
              src={youtube}
              height={1000}
              width={1000}
              className="h-[25px] w-[25px] object-cover"
              alt="youtube"
            />
          )}
          {userData.socialMedia.tiktok && (
            <Image
              src={tiktoc}
              height={1000}
              width={1000}
              className="h-[25px] w-[25px] object-cover"
              alt="tiktok"
            />
          )}
          {userData.socialMedia.twitter && (
            <Image
              src={twitterx}
              height={1000}
              width={1000}
              className="h-[22px] w-[22px] rounded-md object-cover"
              alt="twitterx"
            />
          )}
        </>
      )}
    </div>
  );

  return (
    <div className="">
      <div className="flex gap-5 p-2 md:pr-[2rem] justify-end items-end w-full ">
        <div className="flex items-center gap-2">
          <div className="flex text-[14px] px-2 py-1 text-black bg-[#ffffffa4] rounded-full cursor-pointer gap-2 items-center">
            <PiShare />
            Share
          </div>
          {owned && userData && (
            <EditProfile
              initial_username={userData.profile?.username}
              initial_firstName={userData.profile?.firstname}
              initial_lastName={userData.profile?.lastname}
              initial_description={userData.description}
              initial_avatar={userData.avatar}
              initial_backdrop={userData?.backdrop}
              onClose={() => {
                closeFunc?.();
              }}
            />
          )}
        </div>
      </div>
      <div className="md:h-[40vh] h-[30vh] w-full relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(#000000 5%, transparent 95%)",
            zIndex: 10,
            opacity: 0.3,
          }}
        ></div>

        <Image
          src={userData?.backdrop || "/dummy_image.jpg"}
          height={1000}
          width={1000}
          alt={"backdrop"}
          className="object-cover w-full h-full"
        />
      </div>

      <div className="flex items-start justify-center">
        <div className="rounded-lg md:p-5 p-2 w-[95%] relative z-[20] shadow-lg -mt-10 dark:bg-[#13141E] dark:border dark:border-[#383838] bg-[#F9F9F9]">
          <div className=" md:top-7 top-3 md:right-7 right-3 absolute">
            {userData && !owned && (
              <Button
                asChild
                className="bg-[#000] hover:bg-black dark:hover:bg-white py-2 px-4 font-semibold dark:bg-[#fff] "
                disabled={messageLoading}
              >
                <div
                  onClick={messageStarter}
                  className="flex items-center cursor-pointer gap-2 text-white dark:text-black"
                >
                  <PiChatCircleText />
                  <span className="hidden md:flex">
                    {messageLoading ? "Starting..." : "Message"}
                  </span>
                </div>
              </Button>
            )}
          </div>
          <div className="flex flex-col md:flex-row w-full gap-4">
            <div className="flex flex-col items-center justify-center md:items-start md:justify-normal md:flex-row gap-4 flex-grow">
              <div className="flex-shrink-0">
                <AvatarComp
                  avatar={userData?.avatar || "/Profile_avatar_placeholder.png"}
                  isActive={userData?.isActive}
                  isShowActiveWord={true}
                  className="h-[6rem] w-[6rem] border border-[#888] md:h-[10rem] md:w-[10rem] lg:h-[11rem] lg:w-[11rem] group-hover:scale-[1.1] transition-transform duration-200"
                />
              </div>

              <div className="flex flex-col gap-2 items-center justify-center md:items-start h-full">
                <div
                  className={`flex flex-col ${
                    userData &&
                    userData.accountType === "influencing" &&
                    "md:flex-row md:items-center"
                  } md:gap-2 justify-center text-center md:text-start`}
                >
                  {userData && userData.profile && (
                    <span className="font-medium line-clamp-1 text-[16px] font-raleway">
                      {userData.profile.firstname} {userData.profile.lastname}
                    </span>
                  )}

                  {userData && userData.profile && (
                    <span className="text-[#888] dark:text-[#b2b5b8]">
                      @{userData.profile.username}
                    </span>
                  )}
                </div>

                {userData && userData.category && (
                  <span className="text-[#888] dark:text-[#b2b5b8] md:mt-0 text-[14px]">
                    {userData.category.map((index) => index)}
                  </span>
                )}

                {userData && userData.accountType === "influencing" && (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <PiStarFill color="#ffa72c" />
                      <span className="font-medium text-[16px]">
                        {storeUserData?.profile?.averageRating || 0}
                      </span>
                      {getInfluencerRateInfo && (
                        <span className="text-[#888] dark:text-[#b2b5b8] text-[14px]">
                          ({getInfluencerRateInfo.totalReviews || 0})
                        </span>
                      )}
                    </div>
                    <div className=" border border-r h-5"></div>

                    <div className="flex flex-wrap gap-2">
                      {SocialMediaIcons()}
                    </div>
                  </div>
                )}

                {userData && userData.description && (
                  <div className="mt-4 relative flex flex-col items-center md:items-start text-center md:text-start w-full">
                    <div
                      ref={descriptionRef}
                      className={`text-[14px] overflow-hidden ${
                        isExpanded ? "" : "line-clamp-2"
                      }`}
                    >
                      {userData.description}
                    </div>

                    {isOverflowing && (
                      <Button
                        variant={"link"}
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="p-0 h-auto text-sm font-medium"
                      >
                        {isExpanded ? "Show Less" : "Show More"}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6 mt-[1.5rem] md:mt-[3rem] flex flex-col gap-[4rem] md:gap-[8rem]  ">
        {userData && userData.accountType === "influencing" && (
          <>
            <div className="flex flex-col gap-[1rem]">
              <Header
                label="Packages"
                labelButton="How it works?"
                paragraph={
                  owned
                    ? "Content packages are listed on your profile and can be purchased by brands."
                    : "Content packages are listed on this profile."
                }
                rightDisplay={
                  <>
                    {owned && (
                      <CreatePackage
                        onClose={() => {
                          fetchPackages?.();
                        }}
                      />
                    )}
                  </>
                }
              />

              <div className="flex flex-col">
                <div
                  className={
                    packages.length > 0
                      ? "grid md:px-[2rem] lg:px-0 gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 "
                      : "w-full"
                  }
                >
                  {packages && packages.length > 0 ? (
                    <>
                      {packages.map((item, index) => (
                        <PackageCards
                          key={index}
                          id={item._id}
                          canViewUserPackage={!owned}
                          canEdit={canEdit}
                          description={item.description}
                          platform={
                            item.service && item.service.length > 0
                              ? item.service[0].platform
                              : "No Platform"
                          }
                          display={
                            item.display ||
                            item.createdBy?.avatar ||
                            "/dummy_image.jpg"
                          }
                          title={
                            item.service && item.service.length > 0
                              ? item.service[0].category
                              : "No Title"
                          }
                          price={item.price}
                          editComponent={
                            <EditPackage
                              _id={item._id}
                              canEdit={canEdit}
                              onClose={() => fetchPackages?.() || void 0}
                              initial_price={item.price.toString()}
                              initial_description={item.description}
                              initial_image={
                                item.display || item.createdBy?.avatar || ""
                              }
                              initial_platform={item.service[0].platform}
                              initial_category={item.service[0].category}
                              initial_duration={item.duration}
                            />
                          }
                          viewComponent={
                            <ViewPackage
                              canView={canEdit}
                              _id={item._id}
                              onClose={() => fetchPackages?.() || void 0}
                              initial_price={item.price.toString()}
                              initial_description={item.description}
                              initial_image={
                                item.display || item.createdBy?.avatar || ""
                              }
                              initial_platform={item.service[0].platform}
                              initial_category={item.service[0].category}
                              initial_duration={item.duration}
                            />
                          }
                        />
                      ))}
                    </>
                  ) : (
                    <EmptyState
                      icon={<PiPackage size={32} />}
                      header="No Package Found"
                      paragraph="No packages available."
                      height="fit"
                    />
                  )}

                  {/* {!owned && (
                    <div className="md:p-[1rem] p-[0.5rem] flex flex-col gap-[1rem] border-[#888] border rounded-xl">
                      <div className="relative h-[180px] overflow-hidden rounded-lg">
                        <Image
                          src={btc}
                          height={1000}
                          width={1000}
                          className="h-[180px] object-cover"
                          alt={""}
                        />
                        <span className="text-[15px] absolute font-medium bottom-2 left-2 p-1 px-3 bg-white rounded-full text-black">{`Can't find the package? `}</span>
                      </div>

                      <div className="flex items-start flex-col justify-between">
                        <span className="text-[#888] text-[14px]">
                          Customize pricing, platform, and duration to create a
                          tailored offer and send it directly to{" "}
                          <span className="dark:text-white font-semibold">
                            {" "}
                            {userData && userData.profile && (
                              <>{userData.profile.firstname}</>
                            )}
                          </span>
                        </span>
                        <Button className="py-[.5rem] mt-2 w-full font-semibold  ">
                          Make a custom offer
                        </Button>
                      </div>
                    </div>
                  )} */}
                </div>
                {packages && packages.length > 0 && (
                  <div className="mt-8 flex justify-center">
                    <PaginationComp
                      currentPage={packagePaginationData.currentPage}
                      totalPages={packagePaginationData.totalPages}
                      onPageChange={pageChange}
                    />
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {userData && userData.accountType === "influencing" && (
          <div className="flex flex-col gap-[1rem]">
            <Header
              label={owned ? "My FAQs" : `${userData?.profile?.username} FAQs`}
              rightDisplay={
                <>
                  {owned && (
                    <CreateFAQ
                      onClose={() => {
                        fetchFaqs?.();
                      }}
                    />
                  )}
                </>
              }
              paragraph={
                owned
                  ? "Frequently asked questions are listed on your profile and make it easy for brands to find answers to common questions."
                  : "Frequently asked questions are listed on this profile."
              }
            />
            <FaqTiles
              faqs={getFaqs}
              isEdit={owned && canEdit}
              editAction={(faqId, question, answer) =>
                handleFaqEdit(faqId, question, answer)
              }
            />
            {owned && canEdit && (
              <>
                {isEditDialogOpen && selectedFaqId && (
                  <EditFAQ
                    faqId={selectedFaq?.faqId || ""}
                    initialQuestion={selectedFaq?.question || ""}
                    initialAnswer={selectedFaq?.answer || ""}
                    onClose={handleCloseEditDialog}
                  />
                )}
              </>
            )}
          </div>
        )}

        {userData && userData.accountType === "influencing" && (
          <>
            <div id="reviews" className="flex flex-col gap-[1rem]">
              <Header
                label="Ratings and Reviews"
                rightDisplay={
                  <>
                    {!owned && userData && getInfluencerRateInfo && (
                      <CreateReview
                        onClose={() => {
                          fetchInfluencerRateInfo?.();
                          fetchInfluencerReviews?.();
                        }}
                        influencer_avatar={
                          userData.avatar || "/Profile_avatar_placeholder.png"
                        }
                        influencer_lastname={userData.profile?.lastname || ""}
                        influencer_firstName={userData.profile?.firstname || ""}
                        influencer_id={userData.id || ""}
                        influencer_isActive={userData.isActive || false}
                        influencer_averageRating={
                          getInfluencerRateInfo.averageRating || 0
                        }
                      />
                    )}
                  </>
                }
                paragraph={
                  owned
                    ? "Your ratings and reviews are based on the quality of service provided by you."
                    : "Ratings and reviews are based on the quality of service provided by the influencer."
                }
              />
              <div className="flex md:gap-[3rem] gap-[1rem] flex-col md:flex-row pb-[1rem] ">
                <div className="md:pb-0 pb-[1.5rem] flex flex-col justify-center flex-[1] md:border-[#888888b2] md:border-r md:border-b-0 border-r-0 border-b">
                  <span className="font-medium">Total Reviews</span>

                  <div className="flex gap-2 mt-2 md:mt-3 items-center">
                    {getInfluencerRateInfo && (
                      <span className="font-semibold text-[2rem]">
                        {getInfluencerRateInfo.totalReviews || 0}.0
                      </span>
                    )}
                  </div>
                  <span className="text-[14px] text-[#888] dark:text-[#b2b5b8]">
                    Growth in reviews over the years
                  </span>
                </div>

                <div className="flex flex-[2] border-b md:border-b-0 border-[#888888b2] gap-[1rem] md:gap-[3rem]">
                  <div className="md:pb-0 pb-[1.5rem] flex justify-center flex-col flex-1 md:border-[#888888b2] md:border-r border-r-">
                    <span className="font-medium">Average Rating</span>

                    <div className="flex flex-col md:flex-row md:gap-2 mt-2 md:mt-3 md:items-center">
                      {getInfluencerRateInfo && (
                        <span className="font-semibold text-[2rem]">
                          {getInfluencerRateInfo.averageRating?.toFixed(1) ||
                            0.0}
                        </span>
                      )}
                      <RenderStars
                        rating={getInfluencerRateInfo?.averageRating || 0}
                      />
                    </div>
                    <span className="text-[14px] text-[#888] dark:text-[#b2b5b8]">
                      Average rating over the years
                    </span>
                  </div>

                  <div className="flex flex-1 md:gap-2 flex-col">
                    {ratingCounts && ratingCounts.length > 0 ? (
                      <>
                        {ratingCounts.map((count, index) => (
                          <RatingRow
                            key={index}
                            rating={5 - index}
                            count={count.toString()}
                          />
                        ))}
                      </>
                    ) : (
                      <></>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex w-full overflow-x-auto scrollable snap-x snap-mandatory gap-4 border-t-0 md:border-t border-[#888888b2] pt-[3rem]">
                {getInfluencerReviews && getInfluencerReviews.length > 0 ? (
                  <>
                    {getInfluencerReviews.map((review, index) => (
                      <ReviewCard
                        key={index}
                        userName={`${review.createdBy.profile.firstname} ${review.createdBy.profile.lastname}`}
                        userImage={
                          review.createdBy.avatar ||
                          "/Profile_avatar_placeholder.png"
                        }
                        id={review.createdBy._id}
                        date={review.createdAt}
                        rating={review.rating}
                        comment={review.message}
                        isActive={review.createdBy.isActive || false}
                      />
                    ))}
                  </>
                ) : (
                  <EmptyState
                    icon={<Star size={32} fill="#888" stroke="none" />}
                    header="No Reviews Found"
                    paragraph="No reviews available."
                    height="fit"
                  />
                )}
              </div>
              {getInfluencerReviews && getInfluencerReviews.length > 0 && (
                <div className="mt-8 flex justify-center">
                  <PaginationComp
                    currentPage={paginationReviewsData.currentPage}
                    totalPages={paginationReviewsData.totalPages}
                    onPageChange={pageChangeReviews}
                  />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfileComponent;
