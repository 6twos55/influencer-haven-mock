"use client";

import UserProfileComponent from "@/components/userProfile/profileComp";
import React, { useEffect, useState } from "react";
import {
  GetMyFaq,
  InfluencerRateInfo,
  InfluencerReviewsProps,
  packageCardProps,
  PaginationData,
  UserProfileDataProps,
} from "../../../../utils/type";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

const Profile = () => {
  const { toast } = useToast();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [newUserprofileData, setNewUserProfileData] =
    useState<UserProfileDataProps>({});

  const [getFaq, setGetFaq] = useState<GetMyFaq[]>([]);

  const [getPackage, setGetPackage] = useState<packageCardProps[]>([]);
  const [getInfluencerRateInfo, setGetInfluencerRateInfo] =
    useState<InfluencerRateInfo>({});
  const [getInfluencerReviews, setGetInfluencerReviews] = useState<
    InfluencerReviewsProps[]
  >([]);
  const [paginationReviewsData, setPaginationReviewsData] =
    useState<PaginationData>({
      totalItems: 0,
      currentPage: 1,
      totalPages: 1,
      pageSize: 10,
    });
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });

  const userData = useSelector((state: RootState) => state.auth);
  const profileId = userData.id;

  const fetchUserData = async () => {
    try {
      const response = await apiRequest("GET", "/user");
      setNewUserProfileData(response.data);
    } catch (err) {
      setError("Failed to fetch user data");
    } finally {
      setLoading(false);
    }
  };

  const fetchInfluencerRateInfoData = async () => {
    try {
      const response = await apiRequest(
        "GET",
        `/rate/${profileId}`
      );
      setGetInfluencerRateInfo(response.data);
      console.log(response.data);
    } catch (err) {
      setError("Failed to fetch reviews data");
    } finally {
      setLoading(false);
    }
  };

  const fetchInfluencerReviewsData = (page: number = 1) => {
    apiRequest("GET", `/rate/reviews/${profileId}?page=${page}`)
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

  const fetchPackageData = async (page: number = 1) => {
    try {
      const response = await apiRequest(
        "GET",
        `/package/user?includeUser=true&page=${page}`
      );

      if (response.data) {
        setGetPackage(response.data.results);
        setPaginationData(response.data.pagination);
      }
    } catch (err) {
      toast({
        title: "Error",
        description: `An unexpected error occurred. Please try again. ${err}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFAQData = async () => {
    try {
      const response = await apiRequest("GET", "/faq/user");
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

  return (
    <UserProfileComponent
      loading={loading}
      error={error}
      owned={true}
      canEdit={true}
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
      getInfluencerRateInfo={getInfluencerRateInfo}
      fetchInfluencerRateInfo={fetchInfluencerRateInfoData}
      paginationReviewsData={paginationReviewsData}
      fetchInfluencerReviews={fetchInfluencerReviewsData}
      getInfluencerReviews={getInfluencerReviews}
      pageChangeReviews={handleReviewsPageChange}
    />
  );
};

export default Profile;
