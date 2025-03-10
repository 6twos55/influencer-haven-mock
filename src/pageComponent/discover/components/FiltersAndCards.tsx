"use client";

import { useCallback, useEffect, useState } from "react";
import { LuSettings2 } from "react-icons/lu";
import { FiX } from "react-icons/fi";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import ProductCard from "@/modules/landing/ProductCard";
import apiRequest from "../../../../utils/apiRequest";
import {
  Filters,
  packageCardProps,
  PaginationData,
} from "../../../../utils/type";
import { useToast } from "@/hooks/use-toast";
import { Loading, PackageLoading } from "@/modules/Loading";
import {
  Drawer,
  DrawerTrigger,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import PaginationComp from "@/modules/PaginationComp";
import EmptyState from "@/modules/EmptyState";
import { Package2 } from "lucide-react";
import { categories } from "@/pageComponent/onboarding/components/ListExport";

const priceRanges = [
  { min: 0, max: 50, label: "Up to $50" },
  { min: 50, max: 150, label: "$50 - $150" },
  { min: 150, max: 300, label: "$150 - $300" },
  { min: 300, max: 450, label: "$300 - $450" },
  { min: 450, max: 700, label: "$450 - $700" },
  { min: 700, max: null, label: "$700+" },
];

const durationOptions = [
  { value: "1", label: "1 days" },
  { value: "2", label: "2 days" },
  { value: "3", label: "3 days" },
  { value: "4", label: "4 days" },
  { value: "5", label: "5 days" },
];

interface FiltersAndCardsProps {
  defaultFilters: Filters;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export const FiltersAndCards = ({
  defaultFilters,
  filters,
  setFilters,
}: FiltersAndCardsProps) => {
  const { toast } = useToast();
  const [getPackage, setGetPackage] = useState<packageCardProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });
  const [paginationLoading, setPaginationLoading] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  const fetchPackages = useCallback(
    async (currentFilters: typeof defaultFilters, page: number) => {
      try {
        setPaginationLoading(true);
        const queryParams = new URLSearchParams();

        if (currentFilters.priceRange) {
          const selectedRange = priceRanges.find(
            (range) => range.label === currentFilters.priceRange
          );
          if (selectedRange) {
            queryParams.append("min", selectedRange.min.toString());
            if (selectedRange.max) {
              queryParams.append("max", selectedRange.max.toString());
            }
          }
        }

        if (currentFilters.duration) {
          queryParams.append("duration", currentFilters.duration);
        }

        if (currentFilters.platform) {
          queryParams.append("platform", currentFilters.platform);
        }

        if (currentFilters.category) {
          queryParams.append("category", currentFilters.category);
        }

        queryParams.append("page", page.toString());

        const response = await apiRequest(
          "GET",
          `/package?includeUser=true&${queryParams.toString()}`
        );

        if (response.success) {
          setGetPackage(response?.data?.results);
          setPaginationData(response?.data?.pagination);
        }
      } catch (err) {
        toast({
          title: "Error",
          description: `An unexpected error occurred. Please try again. ${err}`,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
        setPaginationLoading(false);
      }
    },
    [toast]
  );

  useEffect(() => {
    fetchPackages(filters, paginationData.currentPage);
  }, [fetchPackages, filters, paginationData.currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= paginationData.totalPages) {
      setPaginationData((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setPaginationData((prev) => ({ ...prev, currentPage: 1 }));
  };

  const applyFilters = () => {
    setPaginationData((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handleOpen = () => setOpen((prev) => !prev);

  const FilterOptions = () => (
    <div className="flex flex-col gap-6">
      <div className="space-y-4">
        <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold">
          Price Range
        </h2>
        <RadioGroup
          value={filters.priceRange}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, priceRange: value }))
          }
          className="flex flex-col gap-2 sm:gap-4"
        >
          {priceRanges.map((range) => (
            <div className="flex items-center space-x-2" key={range.label}>
              <RadioGroupItem value={range.label} id={range.label} />
              <label
                htmlFor={range.label}
                className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
              >
                {range.label}
              </label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="space-y-4">
        <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold">
          Delivery Date
        </h2>
        <RadioGroup
          value={filters.duration}
          onValueChange={(value) =>
            setFilters((prev) => ({ ...prev, duration: value }))
          }
          className="flex flex-col gap-2 sm:gap-4"
        >
          {durationOptions.map((option) => (
            <div className="flex items-center space-x-2" key={option.value}>
              <RadioGroupItem value={option.value} id={option.value} />
              <label
                htmlFor={option.value}
                className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
              >
                {option.label}
              </label>
            </div>
          ))}
        </RadioGroup>
      </div>
    </div>
  );

  if (loading) return <Loading />;

  return (
    <section className="">
      <div className="flex items-center md:hidden justify-between">
        <Drawer>
          <DrawerOverlay />
          <DrawerTrigger asChild>
            <div className="cursor-pointer my-4 flex gap-[6px] items-center py-2 sm:py-3 pr-0 pl-2 md:pl-3 lg:pl-4">
              <p className="text-base sm:text-[17px] lg:text-[19px] xl:text-xl font-bold leading-none">
                Filters
              </p>
              <LuSettings2 className="text-lg" />
            </div>
          </DrawerTrigger>
          <DrawerContent className="overflow-hidden md:h-[calc(100vh-100px)]">
            <DrawerHeader className="sticky top-0 z-10 border-b border-[#cccccc97]">
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>
                Adjust your search filters here
              </DrawerDescription>
            </DrawerHeader>

            <div className="p-4 sm:p-5 xl:p-7">
              <FilterOptions />
            </div>

            <DrawerFooter className="border-t border-[#cccccc97] sticky bottom-0 z-10 flex justify-between p-4">
              <div className="flex gap-2">
                <DrawerClose>
                  <Button variant="ghost" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </DrawerClose>
                <DrawerClose>
                  <Button className="flex-1" onClick={() => applyFilters()}>
                    Apply Filter
                  </Button>
                </DrawerClose>
              </div>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="md:flex hidden items-center justify-between">
        <div className=""></div>
        <div
          onClick={handleOpen}
          className="cursor-pointer my-4 flex gap-[6px] items-center py-2 sm:py-3 pr-0 pl-2 md:pl-3 lg:pl-4"
        >
          <p className="text-base sm:text-[17px] lg:text-[19px] xl:text-xl font-bold leading-none">
            Filters
          </p>
          <LuSettings2 className="text-lg" />
        </div>
      </div>

      <div className="flex items-start gap-[2rem] relative">
        {open && (
          <div className="hidden md:block border w-[200px] md:w-[25%] lg:w-[17%] md:sticky md:top-[7rem] left-0 border-[#cccccc97] lg:border-none shadow-md lg:shadow-none">
            <div className="flex gap-2 xl:gap-3 items-center pb-3 pt-3 lg:pt-1 pr-2 lg:pr-0 pl-4 lg:pl-5 xl:pl-6">
              <LuSettings2
                className="hover:cursor-pointer text-base sm:text-lg md:text-xl"
                onClick={handleOpen}
              />
              <span className="w-full flex items-center justify-between">
                <p className="text-base sm:text-[17px] lg:text-[19px] xl:text-xl font-bold">
                  Filters
                </p>
                <FiX
                  className="cursor-pointer text-base sm:text-lg md:text-xl"
                  onClick={handleOpen}
                />
              </span>
            </div>

            <aside className="border h-[75vh] overflow-y-scroll border-b-0 border-l-0 border-r-0 lg:border-r border-[#cccccc97] p-4 sm:p-5 xl:p-7">
              <FilterOptions />
              <div className="flex flex-col gap-2 mt-6">
                <Button onClick={() => applyFilters()} className="flex-1">
                  Apply Filter
                </Button>
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="flex-1"
                >
                  Clear Filters
                </Button>
              </div>
            </aside>
          </div>
        )}

        {paginationLoading ? (
          <PackageLoading open={open} />
        ) : (
          <div className={`flex w-[100%] flex-col ${open ? "w-[75%]" : ""}`}>
            <div>
              {getPackage && getPackage.length > 0 ? (
                <div
                  className={`w-[100%] gap-3 grid grid-cols-1 ${
                    open
                      ? "lg:gap-3 md:grid-cols-2 lg:grid-cols-3"
                      : "lg:gap-4 md:grid-cols-3 lg:grid-cols-4"
                  }`}
                >
                  {getPackage.map((item, index) => (
                    <ProductCard
                      key={index}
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
                      stars={5}
                      width="w-full"
                      market={
                        item.service && item.service.length > 0
                          ? `${item.service[0].platform}, ${item.service[0].category}`
                          : "No Title"
                      }
                    />
                  ))}
                </div>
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
            </div>
            {getPackage && getPackage.length > 0 && (
              <div className="mt-8 flex justify-center">
                <PaginationComp
                  currentPage={paginationData.currentPage}
                  totalPages={paginationData.totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
