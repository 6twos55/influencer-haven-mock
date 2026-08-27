"use client";
import React, { useState, useMemo, Suspense } from "react";
import useDebounce from "@/hooks/use-debounce";
import { useSearchParams, useRouter } from "next/navigation";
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
import { MOCK_INFLUENCERS } from "@/lib/mockData";

const PAGE_SIZE = 12;

const platforms = ["instagram", "twitter", "tiktok", "youtube"];

const InfluencersComponent = ({ username }: { username?: string }) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState(
    username || searchParams.get("username") || ""
  );
  const debouncedSearchTerm = useDebounce(searchTerm, 300);
  const [platform, setPlatform] = useState(
    searchParams.get("platform") || "all"
  );
  const [niche, setNiche] = useState(searchParams.get("niche") || "all");
  const [currentPage, setCurrentPage] = useState(1);

  // Client-side search + platform filter
  const filteredInfluencers = useMemo<UserProfileDataProps[]>(() => {
    let results = [...MOCK_INFLUENCERS];

    if (debouncedSearchTerm) {
      const term = debouncedSearchTerm.toLowerCase();
      results = results.filter(
        (u) =>
          u.profile?.username?.toLowerCase().includes(term) ||
          u.profile?.firstname?.toLowerCase().includes(term) ||
          u.profile?.lastname?.toLowerCase().includes(term)
      );
    }

    return results;
  }, [debouncedSearchTerm]);

  // Derived pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredInfluencers.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const pagedInfluencers = filteredInfluencers.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const paginationData: PaginationData = {
    totalItems: filteredInfluencers.length,
    currentPage: safePage,
    totalPages,
    pageSize: PAGE_SIZE,
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
    // Keep URL in sync
    const params = new URLSearchParams(window.location.search);
    if (e.target.value) {
      params.set("username", e.target.value);
    } else {
      params.delete("username");
    }
    params.set("page", "1");
    router.push(`?${params.toString()}`, { scroll: false });
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      const params = new URLSearchParams(searchParams);
      params.set("page", newPage.toString());
      router.push(`?${params.toString()}`, { scroll: false });
    }
  };

  return (
    <div className="px-4 py-8 md:px-8 lg:px-16">
      <header className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">Our Influencers</h1>
        <p className="text-muted-foreground mt-2">
          Discover and connect with talented influencers across various platforms
          and niches.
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
            <label
              htmlFor="platform"
              className="block text-sm font-medium mb-1"
            >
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
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {pagedInfluencers.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {pagedInfluencers.map((influencer) => (
              <InfluencerCard
                key={influencer._id}
                influencer={influencer}
              />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="my-8 sm:my-10 flex justify-center">
              <PaginationComp
                currentPage={paginationData.currentPage}
                totalPages={paginationData.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          )}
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
