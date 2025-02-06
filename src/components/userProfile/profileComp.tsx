"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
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
import apiRequest from "../../../utils/apiRequest";

import instagram from "../../../public/icons-instagram.svg";
import youtube from "../../../public/icons-youtube.svg";
import tiktoc from "../../../public/icons-tiktok.svg";
import twitterx from "../../../public/icons-twitterx.svg";
import {
  packageCardProps,
  PaginationData,
  UserProfileDataProps,
  GetMyFaq,
  profilePropsComponent,
} from "../../../utils/type";
import PackageCards from "@/components/cards/PackageCards";
import { Loading } from "../../modules/Loading";
import { useToast } from "@/hooks/use-toast";
import PaginationComp from "@/modules/PaginationComp";
import EditProfile from "@/pageComponent/profile/components/EditProfile";
import CreateFAQ from "@/pageComponent/profile/components/FAQ/CreateFAQ";
import EditFAQ from "@/pageComponent/profile/components/FAQ/EditFAQ";
import CreatePackage from "@/pageComponent/profile/components/packages/CreatePackage";
import EditPackage from "@/pageComponent/profile/components/packages/EditPackage";
import ViewPackage from "@/pageComponent/profile/components/packages/ViewPackage";

const counts: string[] = ["2.5k", "1.8k", "1.2k", "600", "300"];

type UserProfileData = {
  firstname?: string;
  lastname?: string;
  username?: string;
};

type UserSocialMediaData = {
  instagram: string;
  tictok: string;
  X: string;
  youtube: string;
};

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
  error,
}: profilePropsComponent) => {
  const [newUserprofileData, setNewUserProfileData] =
    useState<UserProfileDataProps>({});

  const [getFaq, setGetFaq] = useState<GetMyFaq[]>([]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedFaqId, setSelectedFaqId] = useState<string | null>(null);
  const [selectedFaq, setSelectedFaq] = useState<{
    faqId: string;
    question: string;
    answer: string;
  } | null>({ faqId: "", question: "", answer: "" });
  const [getPackage, setGetPackage] = useState<packageCardProps[]>([]);
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (descriptionRef.current) {
      setIsOverflowing(
        descriptionRef.current.scrollHeight >
          descriptionRef.current.clientHeight
      );
    }
  }, [userData?.description]);

  const handleFaqEdit = (faqId: string, question: string, answer: string) => {
    setSelectedFaq({ faqId, question, answer });
    setSelectedFaqId(faqId);
    setIsEditDialogOpen(true);
  };

  const handleCloseEditDialog = () => {
    setIsEditDialogOpen(false);
    setSelectedFaqId(null);
    // fetchFAQData();
  };



  const fetchFAQData = async () => {
    try {
      const response = await apiRequest("GET", "/faq/user");
      setGetFaq(response?.data?.results);
    } catch (err) {
      // setError("Failed to fetch user data");
    } finally {
      // setLoading(false);
    }
  };






  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex gap-5 items-end justify-end">
        <div className="flex items-center gap-3">
          <div className="flex cursor-pointer gap-2 items-center ">
            <PiShare />
            <span className="hidden md:flex">Share</span>
          </div>
          <div className="flex ml-3 md:ml-0 cursor-pointer gap-2 items-center ">
            <PiHeart />
            <span className="hidden md:flex">Save</span>
          </div>
          {owned && (
            <>
              {userData && (
                <EditProfile
                  initial_username={userData.profile?.username}
                  initial_firstName={userData.profile?.firstname}
                  initial_lastName={userData.profile?.lastname}
                  initial_description={userData.description}
                  initial_avatar={userData.avatar}
                  initial_backdrop={userData?.backdrop}
                  // onClose={() => {
                  //   fetchUserData();
                  //   fetchPackageData(paginationData.currentPage);
                  // }}
                  onClose={() => {
                    closeFunc?.();
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>

      <Image
        src={userData?.backdrop || "/dummy_image.jpg"}
        height={1000}
        width={1000}
        alt={"backdrop"}
        className="rounded-lg w-full mt-5 object-cover md:h-[30vh] h-[20vh] bg-[#D9D9D9] dark:bg-[#13141E]"
      />
      <div className="flex items-start justify-center">
        <div className="rounded-lg md:p-5 p-2 w-[95%] gap-4 md:gap-0 flex flex-col md:flex-row items-start justify-between shadow-lg -mt-10 dark:bg-[#13141E] dark:border dark:border-[#383838] bg-[#F9F9F9]">
          <div className="flex md:items-center items-start gap-4 ">
            <Image
              src={userData?.avatar || "/Profile_avatar_placeholder.png"}
              height={1000}
              width={1000}
              className="h-[5rem] w-[5rem] md:h-[10rem] md:w-[10rem] lg:h-[12rem] lg:w-[12rem] object-cover rounded-full "
              alt={"profile"}
            />
            <div className="flex flex-col md:gap-2 ">
              <div className="flex flex-col md:flex-row md:gap-2 md:items-center">
                {userData && userData.profile && (
                  <span className="font-medium text-[16px] font-raleway">
                    {userData.profile.firstname} {userData.profile.lastname}
                  </span>
                )}

                {userData && userData.profile && (
                  <span className="text-[#888]">
                    @{userData.profile.username}
                  </span>
                )}
              </div>
              {userData && userData.category && (
                <span className="text-[#888] mt-2 md:mt-0 text-[14px]">
                  {userData.category.map((index) => index)}
                </span>
              )}

              <div className="flex items-center gap-2">
                <PiStarFill />
                <span className="font-medium text-[16px]">4.5</span>
                <span className="text-[#888] text-[14px] ">(40)</span>
              </div>
              <div className="md:flex hidden flex-wrap gap-2">
                <div className="flex gap-2 p-1 bg-[#dabdff3c]  rounded-lg border border-[#ccc] items-center">
                  {userData && userData.accountType === "influencing" && (
                    <div className="flex gap-2 bg-white p-0.5 rounded-lg  dark:bg-[#13141E]">
                      {userData && userData.socialMedia && (
                        <>
                          {userData.socialMedia.instagram && (
                            <>
                              <Image
                                src={instagram}
                                height={1000}
                                width={1000}
                                className="h-[25px] w-[25px] object-cover"
                                alt={"instagram"}
                              />
                            </>
                          )}

                          {userData.socialMedia.youtube && (
                            <>
                              <Image
                                src={youtube}
                                height={1000}
                                width={1000}
                                className="h-[25px] w-[25px] object-cover"
                                alt={"youtube"}
                              />
                            </>
                          )}

                          {userData.socialMedia.tiktok && (
                            <>
                              <Image
                                src={tiktoc}
                                height={1000}
                                width={1000}
                                className="h-[25px] w-[25px] object-cover"
                                alt={"tiktoc"}
                              />
                            </>
                          )}

                          {userData.socialMedia.twitter && (
                            <>
                              <Image
                                src={twitterx}
                                height={1000}
                                width={1000}
                                className="h-[25px] w-[25px] object-cover"
                                alt={"twitterx"}
                              />
                            </>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {/* <span className="text-[14px] flex gap-1">
                      {platform.verified ? (
                        <>{platform.followers} </>
                      ) : (
                        "Unverified"
                      )}{" "}
                      <span className="hidden lg:flex">
                        {platform.platform === "youtube"
                          ? "Subscribers"
                          : "Followers"}
                      </span>
                    </span> */}
                </div>
              </div>
            </div>
          </div>
          <div className="flex md:hidden">
            <div className="flex gap-2 bg-white p-0.5 rounded-lg  dark:bg-[#13141E]">
              {userData && userData.accountType === "influencing" && (
                <>
                  {userData && userData.socialMedia && (
                    <>
                      {userData.socialMedia.instagram && (
                        <>
                          <Image
                            src={instagram}
                            height={1000}
                            width={1000}
                            className="h-[25px] w-[25px] object-cover"
                            alt={"instagram"}
                          />
                        </>
                      )}

                      {userData.socialMedia.youtube && (
                        <>
                          <Image
                            src={youtube}
                            height={1000}
                            width={1000}
                            className="h-[25px] w-[25px] object-cover"
                            alt={"youtube"}
                          />
                        </>
                      )}

                      {userData.socialMedia.tiktok && (
                        <>
                          <Image
                            src={tiktoc}
                            height={1000}
                            width={1000}
                            className="h-[25px] w-[25px] object-cover"
                            alt={"tiktoc"}
                          />
                        </>
                      )}

                      {userData.socialMedia.twitter && (
                        <>
                          <Image
                            src={twitterx}
                            height={1000}
                            width={1000}
                            className="h-[25px] w-[25px] object-cover"
                            alt={"twitterx"}
                          />
                        </>
                      )}
                    </>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="flex items-end justify-end">
            {userData && (
              <div className="flex gap-3 flex-col md:items-center ">
                <Button className="bg-[#000] hover:bg-black dark:hover:bg-white py-[1rem] px-[3rem] font-semibold dark:bg-[#fff] text-white dark:text-black ">
                  Consultation
                </Button>
                <span className="flex items-baseline gap-2">
                  <span className="text-[#888] text-[14px]">
                    Consultation fee:
                  </span>{" "}
                  <span className="font-medium">10$ Per hour</span>
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className=" mt-[1.5rem] md:mt-[3rem] flex flex-col gap-[4rem] md:gap-[8rem]  ">
        {userData && userData.accountType === "influencing" && (
          <div className="relative flex flex-col items-start px-[0.5rem] md:px-[3rem]">
            {userData && userData.description && (
              <>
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
                  >
                    {isExpanded ? "Show Less" : "Show More"}
                  </Button>
                )}
              </>
            )}
          </div>
        )}

        {userData && userData.accountType === "influencing" && (
          <>
            <div className="flex flex-col gap-[1rem]">
              <Header
                label="Packages"
                labelButton="How it works?"
                rightDisplay={<CreatePackage onClose={fetchPackages} />}
              />

              <div className="flex flex-col">
                <div className="grid md:px-[2rem] lg:px-0 gap-3 grid-cols-1 md:grid-cols-3 lg:grid-cols-4 ">
                  {packages && packages.length > 0 ? (
                    <>
                      {packages.map((item, index) => (
                        <PackageCards
                          key={index}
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
                              ? `${item.service[0].platform}, ${item.service[0].category}`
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
                    <></>
                  )}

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
                </div>
                <div className="mt-8 flex justify-center">
                  <PaginationComp
                    currentPage={packagePaginationData.currentPage}
                    totalPages={packagePaginationData.totalPages}
                    onPageChange={pageChange}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* <div className="flex flex-col gap-[1rem]">
          <Header
            label="My FAQ"
            rightDisplay={<CreateFAQ fetchFAQData={fetchFAQData} />}
          />
          <FaqTiles
            faqs={faqs}
            isEdit={true}
            editAction={(faqId, question, answer) =>
              handleFaqEdit(faqId, question, answer)
            }
          />
          {isEditDialogOpen && selectedFaqId && (
            <EditFAQ
              faqId={selectedFaq?.faqId || ""}
              initialQuestion={selectedFaq?.question || ""}
              initialAnswer={selectedFaq?.answer || ""}
              onClose={handleCloseEditDialog}
            />
          )}
        </div> */}

        {userData && userData.accountType === "influencing" && (
          <>
            <div className="flex flex-col gap-[1rem]">
              <Header label="Ratings and Reviews" />
              <div className="flex md:gap-[3rem] gap-[1rem] flex-col md:flex-row pb-[1rem] ">
                <div className="md:pb-0 pb-[1.5rem] flex flex-col justify-center flex-[1] md:border-[#888888b2] md:border-r md:border-b-0 border-r-0 border-b">
                  <span className="font-medium">Total Reviews</span>

                  <div className="flex gap-2 mt-2 md:mt-3 items-center">
                    <span className="font-semibold text-[2rem]">10.0k</span>
                    <div className="px-1.5 rounded-full flex gap-1.5 items-center text-[12px] bg-[#c2ffc3b8]">
                      21% <PiChartLineUp size={12} />
                    </div>
                  </div>
                  <span className="text-[14px] text-[#888] ">
                    Growth in reviews over the years
                  </span>
                </div>

                <div className="flex flex-[2] border-b md:border-b-0 border-[#888888b2] gap-[1rem] md:gap-[3rem]">
                  <div className="md:pb-0 pb-[1.5rem] flex justify-center flex-col flex-1 md:border-[#888888b2] md:border-r border-r-">
                    <span className="font-medium">Average Rating</span>

                    <div className="flex flex-col md:flex-row md:gap-2 mt-2 md:mt-3 md:items-center">
                      <span className="font-semibold text-[2rem]">4.0k</span>
                      <RenderStars rating={4} />
                    </div>
                    <span className="text-[14px] text-[#888]">
                      Average rating over the years
                    </span>
                  </div>

                  <div className="flex flex-1 md:gap-2 flex-col">
                    {counts.map((count, index) => (
                      <RatingRow key={index} rating={5 - index} count={count} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex w-full overflow-x-scroll snap-x snap-mandatory gap-4 border-t-0 md:border-t border-[#888888b2] pt-[3rem]">
                <ReviewCard
                  userName="Edward James"
                  userImage={btc}
                  date="02-11-2024"
                  rating={3.5}
                  comment="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo perferendis eum suscipit itaque ex quod nam accusantium corrupti similique aliquam, corporis quia? Excepturi?"
                  buttonLabel="Reply"
                  onButtonClick={() => {}}
                />
                <ReviewCard
                  userName="Edward James"
                  userImage={btc}
                  date="02-11-2024"
                  rating={3.5}
                  comment="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo perferendis eum suscipit itaque ex quod nam accusantium corrupti similique aliquam, corporis quia? Excepturi?"
                  buttonLabel="Reply"
                  onButtonClick={() => {}}
                />
                <ReviewCard
                  userName="Austin Jones"
                  userImage={btc}
                  date="05-12-2024"
                  rating={5}
                  buttonLabel="Edit"
                  onButtonClick={() => {}}
                  response={{
                    responderName: "Alex Response",
                    responderImage: btc,
                    responderDate: "02-11-2024",
                    responseText:
                      "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
                  }}
                />
                <ReviewCard
                  userName="Austin Jones"
                  userImage={btc}
                  date="05-12-2024"
                  rating={5}
                  comment="Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo perferendis eum suscipit itaque ex quod nam accusantium corrupti similique aliquam, corporis quia? Excepturi?"
                  buttonLabel="Edit"
                  onButtonClick={() => {}}
                  response={{
                    responderName: "Alex Response",
                    responderImage: btc,
                    responderDate: "02-11-2024",
                    responseText:
                      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt, quisquam labore doloremque totam quis modi explicabo.",
                  }}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default UserProfileComponent;
