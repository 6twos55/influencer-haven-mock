"use client";

import UserProfileComponent from "@/components/userProfile/profileComp";
// import ProfilePage from "@/pageComponent/profile";
import React, { useEffect, useRef, useState } from "react";
import {
  GetMyFaq,
  packageCardProps,
  PaginationData,
  UserProfileDataProps,
} from "../../../../utils/type";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";

const Profile = () => {
  //   const descriptionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const [newUserprofileData, setNewUserProfileData] =
    useState<UserProfileDataProps>({});

  const [getFaq, setGetFaq] = useState<GetMyFaq[]>([]);

  const [getPackage, setGetPackage] = useState<packageCardProps[]>([]);
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });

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
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchFAQData = async () => {
    console.log("fetching faq");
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
    await Promise.all([fetchUserData(), fetchFAQData(), fetchPackageData(1)]);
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

  useEffect(() => {
    if (paginationData.currentPage > 0) {
      fetchPackageData(paginationData.currentPage);
    }
  }, [paginationData.currentPage, fetchPackageData]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= paginationData.totalPages) {
      setPaginationData((prev) => ({ ...prev, currentPage: newPage }));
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
    />
  );
};

export default Profile;
