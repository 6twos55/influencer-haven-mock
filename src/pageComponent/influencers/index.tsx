"use client";
import React, { useState, useEffect, Suspense } from "react";
import useDebounce from "@/hooks/use-debounce";
import { useSearchParams, useRouter } from "next/navigation";
import apiRequest from "../../../utils/apiRequest";
import { UserProfileDataProps, PaginationData } from "../../../utils/type";
import InfluencerCard from "@/components/cards/InfluencerCard";
import { Loading } from "@/modules/Loading";
import EmptyState from "@/modules/EmptyState";
import PaginationComp from "@/modules/PaginationComp";
import Input from "@/modules/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PiUsers } from "react-icons/pi";

const InfluencersComponent = ({ username }: { username?: string }) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [influencers, setInfluencers] = useState<UserProfileDataProps[]>([]);
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 12,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchTerm, setSearchTerm] = useState(username || searchParams.get("username") || "");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [platform, setPlatform] = useState(searchParams.get("platform") || "all");
  const [niche, setNiche] = useState(searchParams.get("niche") || "all");

  const niches = [
    // "Science & Technology",
    // "Fitness",
    "Crypto",
    // "Finance",
    // "Music & Dance",
    // "Beauty",
    // "Travel",
    // "Sports",
    // "Cooking",
    // "Business",
  ];

  const platforms = ["instagram", "twitter", "tiktok", "youtube"];

  useEffect(() => {
    const fetchInfluencers = async () => {
      setLoading(true);
      setError(null);
      try {
        const page = searchParams.get("page") || "1";
        const queryParams = new URLSearchParams();
        queryParams.set("page", page);
        if (debouncedSearchTerm) {
          queryParams.set("username", debouncedSearchTerm);
        }
        // if (platform !== "all") {
        //   queryParams.set("platform", platform);
        // }
        // if (niche !== "all") {
        //   queryParams.set("niche", niche);
        // }
        const response = await apiRequest("GET", `/public/users?${queryParams.toString()}`);
        setInfluencers(response.data.data.results);
        setPaginationData(response.data.data.pagination);
        
      } catch (err: any) {
        setError(err.message || "An error occurred while fetching influencers.");
      } finally {
        setLoading(false);
      }
    };

    fetchInfluencers();
  }, [searchParams, debouncedSearchTerm, platform, niche]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (debouncedSearchTerm) {
      params.set("username", debouncedSearchTerm);
    } else {
      params.delete("username");
    }
    // if (platform !== "all") {
    //   params.set("platform", platform);
    // } else {
    //   params.delete("platform");
    // }
    // if (niche !== "all") {
    //   params.set("niche", niche);
    // } else {
    //   params.delete("niche");
    // }
    params.set("page", "1");
    router.push(`?${params.toString()}`);
  }, [debouncedSearchTerm, platform, niche, router]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage.toString());
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="px-4 py-8 md:px-8 lg:px-16">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">Our Influencers</h1>
        <p className="text-muted-foreground mt-2">
          Discover and connect with talented influencers across various platforms and niches.
        </p>
      </header>

      <div className="mb-6 sm:mb-8 sm:p-4 rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-1">
            <label htmlFor="search" className="block text-sm font-medium mb-1">
              Search by username 
            </label>
            <Input
              id="search"
              placeholder="e.g. 'john'"
              value={searchTerm}
              onChange={handleSearch}
            />
          </div>
          <div>
            <label htmlFor="platform" className="block text-sm font-medium mb-1">
              Platform
            </label>
            <Select value={platform} onValueChange={setPlatform} disabled>
              <SelectTrigger id="platform">
                <SelectValue placeholder="All Platforms" />
              </SelectTrigger>
              <SelectContent className="overflow-hidden scrollable">
                <SelectItem value="all">All Platforms</SelectItem>
                {platforms.map((p) => (
                  <SelectItem key={p} value={p} className="capitalize">
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label htmlFor="niche" className="block text-sm font-medium mb-1">
              Niche
            </label>
            <Select value={niche} onValueChange={setNiche} disabled>
              <SelectTrigger id="niche">
                <SelectValue placeholder="All Niches" />
              </SelectTrigger>
              <SelectContent className="overflow-hidden scrollable">
                <SelectItem value="all">All Niches</SelectItem>
                {niches.map((n) => (
                  <SelectItem key={n} value={n}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {loading ? (
        <Loading />
      ) : error ? (
        <EmptyState icon={<PiUsers size={40} />} header="Couldn't fetch influencers" paragraph={error} />
      ) : influencers.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {influencers.map((influencer, index) => (
              <InfluencerCard key={index} influencer={influencer} />
            ))}
          </div>
          <div className="my-8 sm:my-10 flex justify-center">
            <PaginationComp
              currentPage={paginationData.currentPage}
              totalPages={paginationData.totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      ) : (
        <EmptyState
          icon={<PiUsers size={40} />}
          header="No Influencers Found"
          paragraph="Try adjusting your search or filters."
        />
      )}
    </div>
  );

};

const InfluencersPage = ({ username }: { username?: string }) => (
  <Suspense fallback={<Loading />}>
    <InfluencersComponent username={username} />
  </Suspense>
);


export default InfluencersPage;
