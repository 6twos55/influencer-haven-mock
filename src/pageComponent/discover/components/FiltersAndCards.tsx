"use client";

import { useEffect, useState } from "react";
import { LuSettings2 } from "react-icons/lu";
import { FiX } from "react-icons/fi";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import ProductCard from "@/modules/landing/ProductCard";
import apiRequest from "../../../../utils/apiRequest";
import { packageCardProps, PaginationData } from "../../../../utils/type";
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

const sortByOptions = ["Relevant", "Newest", "Oldest"];
const priceOptions = [
  "50 - 150",
  "150 - 300",
  "300 - 450",
  "450 - 700",
  " 700 - 850 ",
  "850 above",
];
const platformOptions = ["Twitter (X)", "Instagram", "Youtube", "TiKTok"];

export const FiltersAndCards = () => {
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

  const fetchPackageData = async (page: number) => {
    try {
      const response = await apiRequest(
        "GET",
        `/package?includeUser=true&page=${page}`
      );

      if (response.success) {
        setGetPackage(response?.data?.results);
        setPaginationData(response?.data?.pagination);
      }
    } catch (err) {
      toast({
        title: "Error",
        description: `An unexpected error occurred. Please try again. ${err}`,
      });
    } finally {
      setLoading(false);
      setPaginationLoading(false);
    }
  };

  useEffect(() => {
    fetchPackageData(paginationData.currentPage);
  }, [paginationData.currentPage]);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= paginationData.totalPages) {
      setPaginationLoading(true);
      setPaginationData((prev) => ({ ...prev, currentPage: newPage }));
    }
  };

  const [open, setOpen] = useState<boolean>(false);
  const handleOpen = () => {
    setOpen((prev) => !prev);
  };

  if (loading) return <Loading />;

  return (
    <section className="">
      <div className="flex items-center md:hidden justify-between">
        <div className=""></div>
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

            <aside className="overflow-y-scroll max-h-[60vh] flex flex-col gap-6">
              <div className="border-b border-[#cccccc97] p-4 sm:p-5 xl:p-7 flex items-start flex-col space-y-2">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Sort by
                </h2>
                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-2 sm:gap-4"
                >
                  {sortByOptions.map((option) => (
                    <div className="flex items-center space-x-2" key={option}>
                      <RadioGroupItem value={option} id={option} />
                      <label
                        htmlFor={option}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {option}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="border-b border-[#cccccc97] p-4 sm:p-5 xl:p-7 flex items-start flex-col space-y-2">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Prices
                </h2>
                <RadioGroup className="flex flex-col gap-2 sm:gap-4">
                  {priceOptions.map((price) => (
                    <div className="flex items-center space-x-2" key={price}>
                      <RadioGroupItem value={price} id={price} />
                      <label
                        htmlFor={price}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {price}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="p-4 sm:p-5 xl:p-7 flex items-start flex-col space-y-2">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Platforms
                </h2>
                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-2 sm:gap-4"
                >
                  {platformOptions.map((range) => (
                    <div className="flex items-center space-x-2" key={range}>
                      <RadioGroupItem value={range} id={range} />
                      <label
                        htmlFor={range}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {range}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </aside>

            <DrawerFooter className="border-t border-[#cccccc97] sticky bottom-0 z-10 flex justify-between p-4">
              <DrawerClose>
                <Button variant="ghost">Cancel</Button>
              </DrawerClose>
              <Button>Apply Filter</Button>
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
          </p>{" "}
          <LuSettings2 className="text-lg" />
        </div>
      </div>

      <div className="flex items-start gap-[2rem] relative">
        {open && (
          <div className="hidden md:block border w-[200px] md:w-[25%] lg:w-[17%] md:sticky  md:top-[7rem] left-0 border-[#cccccc97] lg:border-none shadow-md lg:shadow-none">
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

            <aside className="border h-[75vh] overflow-y-scroll border-b-0 border-l-0 border-r-0 lg:border-r border-[#cccccc97]">
              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7 border-b border-b-[#cccccc97]">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Sort by
                </h2>
                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-2 sm:gap-4"
                >
                  {sortByOptions.map((option) => (
                    <div className="flex items-center space-x-2" key={option}>
                      <RadioGroupItem value={option} id={option} />
                      <label
                        htmlFor={option}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {option}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </span>

              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7 border-b border-b-[#cccccc97]">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Prices
                </h2>
                <RadioGroup className="flex flex-col gap-2 sm:gap-4">
                  {priceOptions.map((price) => (
                    <div className="flex items-center space-x-2" key={price}>
                      <RadioGroupItem value={price} id={price} />
                      <label
                        htmlFor={price}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {price}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </span>

              <span className="flex flex-col gap-3 lg:gap-4 xl:gap-5 p-4 sm:p-5 xl:p-7">
                <h2 className="text-sm sm:text-base md:text-[17px] xl:text-lg font-bold leading-none">
                  Platforms
                </h2>
                <RadioGroup
                  defaultValue="Relevant"
                  className="flex flex-col gap-2 sm:gap-4"
                >
                  {platformOptions.map((range) => (
                    <div className="flex items-center space-x-2" key={range}>
                      <RadioGroupItem value={range} id={range} />
                      <label
                        htmlFor={range}
                        className="text-[13px] sm:text-sm md:text-[15px] lg:text-base font-medium leading-none"
                      >
                        {range}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              </span>
            </aside>
          </div>
        )}

        {paginationLoading ? (
          <PackageLoading open={open} />
        ) : (
          <div className={`flex w-[100%] flex-col ${open ? "w-[75%]" : ""}`}>
            <div
              className={`w-[100%] gap-3 grid grid-cols-1 ${
                open
                  ? "lg:gap-3 md:grid-cols-2 lg:grid-cols-3"
                  : "lg:gap-4 md:grid-cols-3 lg:grid-cols-4"
              }`}
            >
              {getPackage && getPackage.length > 0 ? (
                <>
                  {getPackage.map((item, index) => (
                    <ProductCard
                      key={index}
                      id={item._id}
                      createdById={item.createdBy?._id}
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
                </>
              ) : (
                <></>
              )}
            </div>
            <div className="mt-8 flex justify-center">
              <PaginationComp
                currentPage={paginationData.currentPage}
                totalPages={paginationData.totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
