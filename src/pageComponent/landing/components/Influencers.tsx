"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import ProductCard from "@/modules/landing/ProductCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Filters } from "../../../../utils/type";
import { Loading, PackageLoading } from "@/modules/Loading";
import EmptyState from "@/modules/EmptyState";
import { Package2 } from "lucide-react";
import { MOCK_PACKAGES } from "@/lib/mockData";

interface InfluencerCardsProps {
  defaultFilters: Filters;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

const Influencers = ({
  defaultFilters,
  filters,
  setFilters,
}: InfluencerCardsProps) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [packageLoading, setPackageLoading] = useState<boolean>(false);

  // Simulate initial data load
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  // Simulate filter-change loading
  const prevFiltersRef = React.useRef(filters);
  useEffect(() => {
    if (
      prevFiltersRef.current.platform !== filters.platform ||
      prevFiltersRef.current.category !== filters.category
    ) {
      prevFiltersRef.current = filters;
      setPackageLoading(true);
      const timer = setTimeout(() => setPackageLoading(false), 400);
      return () => clearTimeout(timer);
    }
    prevFiltersRef.current = filters;
  }, [filters]);

  // Client-side filtering — no API needed
  const filteredPackages = useMemo(() => {
    return MOCK_PACKAGES.filter((pkg) => {
      const service = pkg.service?.[0];
      if (filters.platform && service?.platform !== filters.platform) {
        return false;
      }
      if (filters.category && service?.category !== filters.category) {
        return false;
      }
      return true;
    }).slice(0, 20);
  }, [filters]);

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  return (
    <section className="flex flex-col ml-2 sm:ml-5 md:ml-10 lg:ml-[52px]">
      <div>
        <header className="mb-6 sm:mb-8 md:mb-12">
          <h2 className="text-[17.5px] sm:text-[22px] md:text-[25px] lg:text-[28px] font-bold">
            Social Media Influencers
          </h2>
        </header>

        {loading ? (
          <Loading />
        ) : packageLoading ? (
          <PackageLoading />
        ) : filteredPackages.length > 0 ? (
          <>
            <div className="relative z-10 flex flex-col gap-9 sm:gap-14 md:gap-16">
              <section className="flex overflow-x-auto scrollbar-hide scroll-smooth">
                {filteredPackages.map((item, index) => (
                  <div
                    key={item._id}
                    className={`${index === 0 ? "onboarding-package-card" : ""}`}
                  >
                    <ProductCard
                      id={item._id}
                      createdById={item.createdBy?._id}
                      isActive={item.createdBy?.isActive}
                      avatar={item.createdBy?.avatar || ""}
                      name={` ${item.createdBy?.profile?.firstname} ${item.createdBy?.profile?.lastname} `}
                      username={
                        item.createdBy?.profile?.username || "Anonymous"
                      }
                      description={item.description}
                      socials={
                        item.service && item.service.length > 0
                          ? item.service[0].platform
                          : "No Platform"
                      }
                      coverImg={item.display || item.createdBy?.avatar || ""}
                      price={item.price}
                      market={
                        item.service && item.service.length > 0
                          ? item.service[0].category
                          : "No Title"
                      }
                    />
                  </div>
                ))}
              </section>
            </div>
          </>
        ) : (
          <EmptyState
            icon={<Package2 className="h-8 w-8" />}
            header="No packages found"
            paragraph={
              filters.priceRange || filters.duration
                ? "Try adjusting your filters or clear them to see more results"
                : "We couldn't find any packages. Please check back later."
            }
            button={
              (filters.priceRange || filters.duration) && (
                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              )
            }
          />
        )}

        <div className="mr-2 sm:mr-0 mt-10 sm:mt-16 md:mt-20 flex justify-center">
          <Button variant="outline" asChild>
            <Link
              href={"/discover"}
              className="py-4 sm:py-6 px-4 sm:px-10 md:px-14 border-2 font-semibold !rounded-2xl flex gap-2 hover:gap-3 sm:gap-3 sm:hover:gap-4 hover:transition-all hover:duration-75 items-center dark:hover:bg-[#121212]"
            >
              <span className="text-[13px] sm:text-[15px] md:text-base">
                Search all influencers
              </span>
              <BsArrowRight className="text-xl" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Influencers;
