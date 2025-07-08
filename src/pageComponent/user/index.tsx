import UserProfileComponent from "@/components/userProfile/profileComp";
import { useChatContext } from "@/components/provider/ChatContext";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect, useState } from "react";
import {
  GetMyFaq,
  InfluencerRateInfo,
  InfluencerReviewsProps,
  packageCardProps,
  PaginationData,
  UserProfileDataProps,
} from "../../../utils/type";
import apiRequest from "../../../utils/apiRequest";
import { useParams, useRouter } from "next/navigation";

const ViewUser = () => {
  const { toast } = useToast();
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const { setSelectedChat } = useChatContext();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [messageLoading, setMessageLoading] = useState<boolean>(false);

  const [newUserprofileData, setNewUserProfileData] =
    useState<UserProfileDataProps>({});
  const [getInfluencerRateInfo, setGetInfluencerRateInfo] =
    useState<InfluencerRateInfo>({});
  const [getInfluencerReviews, setGetInfluencerReviews] = useState<
    InfluencerReviewsProps[]
  >([]);

  const [getFaq, setGetFaq] = useState<GetMyFaq[]>([]);

  const [getPackage, setGetPackage] = useState<packageCardProps[]>([]);
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });
  const [paginationReviewsData, setPaginationReviewsData] =
    useState<PaginationData>({
      totalItems: 0,
      currentPage: 1,
      totalPages: 1,
      pageSize: 10,
    });

  const fetchUserData = async () => {
    try {
      const response = await apiRequest("GET", `/public/profile/${id}`);
      setNewUserProfileData(response.data);
    } catch (err) {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  const fetchInfluencerRateInfoData = async () => {
    try {
      const response = await apiRequest("GET", `/rate/${id}`);
      setGetInfluencerRateInfo(response.data);
    } catch (err) {
      setError("Failed to fetch reviews data");
    } finally {
      setLoading(false);
    }
  };

  const fetchInfluencerReviewsData = (page: number = 1) => {
    apiRequest("GET", `/rate/reviews/${id}?page=${page}`)
      .then((res) => {
        if (res.success === true) {
          setGetInfluencerReviews(res.data.results);
          setPaginationReviewsData(res.data.pagination);
        }

        if (res.success === false) {
          toast({
            title: "Error",
            description: `An unexpected error occurred. Please try again. ${res.message}`,
            variant: "destructive",
          });
        }
      })
      .catch((err) => {
        toast({
          title: "Error",
          description: `An unexpected error occurred. Please try again. ${err}`,
          variant: "destructive",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchPackageData = (page: number = 1) => {
    apiRequest("GET", `/public/packages/${id}?includeUser=true&page=${page}`)
      .then((res) => {
        if (res.success === true) {
          setGetPackage(res.data.results);
          setPaginationData(res.data.pagination);
        }

        if (res.success === false) {
          toast({
            title: "Error",
            description: `An unexpected error occurred. Please try again. ${res.message}`,
            variant: "destructive",
          });
        }
      })
      .catch((err) => {
        toast({
          title: "Error",
          description: `An unexpected error occurred. Please try again. ${err}`,
          variant: "destructive",
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const fetchFAQData = async () => {
    try {
      const response = await apiRequest("GET", `/public/faq/${id}`);
      setGetFaq(response?.data?.results);
    } catch (err) {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  const initializeData = async () => {
    await Promise.all([
      fetchUserData(),
      fetchFAQData(),
      fetchPackageData(1),
      fetchInfluencerRateInfoData(),
      fetchInfluencerReviewsData(1),
    ]);
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      initializeData();
    }
    return () => {
      mounted = false;
    };
  }, []);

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

  const faqs =
    getFaq?.map((faq) => ({
      faqId: faq._id,
      question: faq.question,
      answer: faq.answer,
    })) || [];

  if (!id || Array.isArray(id)) {
    return <div>Invalid or missing user ID</div>;
  }

  const conversationStarter = async () => {
    if (messageLoading) return;
    setMessageLoading(true);
    try {
      const res = await apiRequest("POST", `/message/${id}`);
      console.log("Conversation starter response:", res);
      if (res.success && res.data?.conversationId) {
        setSelectedChat(
          res.data.conversationId,
          newUserprofileData.id || null,
          newUserprofileData.avatar || null,
          newUserprofileData.profile?.firstname || null,
          newUserprofileData.profile?.lastname || null,
          newUserprofileData.isActive || false
        );
        router.push(`/message?conversationId=${res.data.conversationId}`);
      } else {
        toast({
          title: "Error",
          description: "Could not start conversation. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setMessageLoading(false);
    }
  };

  return (
    <UserProfileComponent
      loading={loading}
      messageLoading={messageLoading}
      error={error}
      owned={false}
      canEdit={false}
      userData={newUserprofileData}
      packages={getPackage}
      getFaqs={faqs}
      fetchFaqs={fetchFAQData}
      packagePaginationData={paginationData}
      pageChange={handlePageChange}
      fetchPackages={fetchPackageData}
      closeFunc={() => {
        fetchUserData();
      }}
      messageStarter={conversationStarter}
      getInfluencerRateInfo={getInfluencerRateInfo}
      fetchInfluencerRateInfo={fetchInfluencerRateInfoData}
      paginationReviewsData={paginationReviewsData}
      fetchInfluencerReviews={fetchInfluencerReviewsData}
      getInfluencerReviews={getInfluencerReviews}
      pageChangeReviews={handleReviewsPageChange}
    />
  );
};

export default ViewUser;
