import UserProfileComponent from "@/components/userProfile/profileComp";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect, useState } from "react";
import {
  GetMyFaq,
  InfluencerRateInfo,
  InfluencerReviewsProps,
  NewFaqData,
  packageCardProps,
  PaginationData,
  UserProfileDataProps,
} from "../../../utils/type";
import { useParams } from "next/navigation";
import {
  getMockUserById,
  getMockPackagesByUserId,
  getMockFaqsByUserId,
  getMockReviewsByUserId,
  getMockRateInfoByUserId,
  DEFAULT_PAGINATION,
} from "@/lib/mockData";

const ViewUser = () => {
  const { toast } = useToast();
  const params = useParams();
  const id = params.id;

  const [error] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [newUserprofileData, setNewUserProfileData] =
    useState<UserProfileDataProps>({});
  const [getInfluencerRateInfo, setGetInfluencerRateInfo] =
    useState<InfluencerRateInfo>({});
  const [getInfluencerReviews, setGetInfluencerReviews] = useState<
    InfluencerReviewsProps[]
  >([]);
  const [getFaq, setGetFaq] = useState<NewFaqData[]>([]);
  const [getPackage, setGetPackage] = useState<packageCardProps[]>([]);

  const [paginationData, setPaginationData] =
    useState<PaginationData>(DEFAULT_PAGINATION);
  const [paginationReviewsData, setPaginationReviewsData] =
    useState<PaginationData>(DEFAULT_PAGINATION);

  // Load all mock data for this user once on mount
  useEffect(() => {
    if (!id || Array.isArray(id)) return;

    const timer = setTimeout(() => {
      const user = getMockUserById(id);
      const packages = getMockPackagesByUserId(id);
      const faqs = getMockFaqsByUserId(id);
      const reviews = getMockReviewsByUserId(id);
      const rateInfo = getMockRateInfoByUserId(id);

      setNewUserProfileData(user);
      setGetPackage(packages);
      setGetFaq(faqs);
      setGetInfluencerReviews(reviews);
      setGetInfluencerRateInfo(rateInfo);

      setPaginationData({
        totalItems: packages.length,
        currentPage: 1,
        totalPages: Math.max(1, Math.ceil(packages.length / 10)),
        pageSize: 10,
      });
      setPaginationReviewsData({
        totalItems: reviews.length,
        currentPage: 1,
        totalPages: Math.max(1, Math.ceil(reviews.length / 10)),
        pageSize: 10,
      });

      setLoading(false);
    }, 700);

    return () => clearTimeout(timer);
  }, [id]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= paginationData.totalPages) {
      setPaginationData((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  const handleReviewsPageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= paginationReviewsData.totalPages) {
      setPaginationReviewsData((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  const faqs: NewFaqData[] = getFaq.map((faq) => ({
    faqId: faq.faqId,
    question: faq.question,
    answer: faq.answer,
  }));

  if (!id || Array.isArray(id)) {
    return <div>Invalid or missing user ID</div>;
  }

  // In demo mode, messaging is disabled — show an informative toast
  const conversationStarter = () => {
    toast({
      title: "Demo Mode",
      description:
        "Messaging is disabled in portfolio preview mode. In the live app, you'd be taken directly to a conversation.",
    });
  };

  return (
    <UserProfileComponent
      loading={loading}
      messageLoading={false}
      error={error}
      owned={false}
      canEdit={false}
      userData={newUserprofileData}
      packages={getPackage}
      getFaqs={faqs}
      packagePaginationData={paginationData}
      pageChange={handlePageChange}
      getInfluencerRateInfo={getInfluencerRateInfo}
      paginationReviewsData={paginationReviewsData}
      getInfluencerReviews={getInfluencerReviews}
      pageChangeReviews={handleReviewsPageChange}
      messageStarter={conversationStarter}
    />
  );
};

export default ViewUser;
