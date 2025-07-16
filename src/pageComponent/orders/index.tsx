"use client";
import { useCallback, useEffect, useState } from "react";

import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import { TbReceipt } from "react-icons/tb";
import { IoHourglassOutline, IoFilterSharp } from "react-icons/io5";
import { PiMagnifyingGlass } from "react-icons/pi";
import { SiTicktick } from "react-icons/si";
import { HiOutlineCurrencyDollar } from "react-icons/hi2";
import { FaUserAlt } from "react-icons/fa";

import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import OrderDialog from "./components/OrderDialog";
import {
  AllBookedOrder,
  OrderStatistics,
  PaginationData,
} from "../../../utils/type";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../utils/apiRequest";
import PaginationComp from "@/modules/PaginationComp";
import AvatarComp from "@/modules/AvatarComp";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import Link from "next/link";
const OrdersPage = () => {
  const userData = useSelector((state: RootState) => state.auth);

  const [openDialog, setOpenDialog] = useState<string | null>(null);
  const [ordersData, setOrdersData] = useState<AllBookedOrder[]>([]);
  const [ordersStats, setOrdersStats] = useState<OrderStatistics>({
    totalOrders: 0,
    orderPaymentDetailsPaymentStatusPending: 0,
    orderCompleted: 0,
    totalOrderPrice: 0,
    paymentConfirmed: 0,
    orderAwaitingApproval: 0,
  });
  const [filteredOrders, setFilteredOrders] = useState<AllBookedOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOptions, setFilterOptions] = useState({
    status: "",
    paymentStatus: "",
  });
  const [paginationData, setPaginationData] = useState<PaginationData>({
    totalItems: 0,
    currentPage: 1,
    totalPages: 1,
    pageSize: 10,
  });
  const [paginationLoading, setPaginationLoading] = useState<boolean>(false);
  const { toast } = useToast();

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchTerm(search);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (!ordersData.length) return;

    let filtered = [...ordersData];

    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      filtered = filtered.filter((order) => {
        const platform =
          order.package.service?.[0]?.platform?.toLowerCase() || "";
        const category =
          order.package.service?.[0]?.category?.toLowerCase() || "";
        const firstName =
          order.executor?.profile?.firstname?.toLowerCase() ||
          order.createdBy?.profile?.firstname?.toLowerCase() ||
          "";
        const lastName =
          order.executor?.profile?.lastname?.toLowerCase() ||
          order.createdBy?.profile?.lastname?.toLowerCase() ||
          "";
        const executorName = `${firstName} ${lastName}`.trim().toLowerCase();
        const orderId = order.orderId.toLowerCase();

        return (
          platform.includes(lowerSearchTerm) ||
          category.includes(lowerSearchTerm) ||
          executorName.includes(lowerSearchTerm) ||
          orderId.includes(lowerSearchTerm)
        );
      });
    }

    if (filterOptions.status) {
      filtered = filtered.filter(
        (order) => order.status === filterOptions.status
      );
    }

    if (filterOptions.paymentStatus) {
      filtered = filtered.filter(
        (order) =>
          order.paymentDetails.paymentStatus === filterOptions.paymentStatus
      );
    }

    setFilteredOrders(filtered);
  }, [searchTerm, ordersData, filterOptions]);

  const fetchAllOrders = async (page: number = 1) => {
    try {
      setPaginationLoading(true);
      setLoading(true);
      const response = await apiRequest("GET", `/order?page=${page}`);
      setOrdersData(response.data.results);
      setFilteredOrders(response.data.results);
      setPaginationData(response.data.pagination);
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to fetch order data, ${err}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderStats = async () => {
    try {
      const response = await apiRequest("GET", `/order/statics`);
      if (response.success) {
        setOrdersStats(response.data);
      } else {
        toast({
          title: "Error",
          description: response.message,
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to fetch order statistics, ${err}`,
        variant: "destructive",
      });
    } finally {
      setPaginationLoading(false);
    }
  };

  const initializeData = async () => {
    await Promise.all([fetchAllOrders(), fetchOrderStats()]);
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

  const toggleFilter = useCallback(
    (key: "status" | "paymentStatus", value: string) => {
      setFilterOptions((prev) => {
        if (prev[key] === value) {
          return { ...prev, [key]: "" };
        }
        return { ...prev, [key]: value };
      });
    },
    []
  );

  const clearFilters = useCallback(() => {
    setFilterOptions({
      status: "",
      paymentStatus: "",
    });
    setSearch("");
    setSearchTerm("");
  }, []);

  const cards = [
    {
      heading: ordersStats?.totalOrders || 0,
      label: "Total Orders",
      icon: <TbReceipt className="text-lg sm:text-xl lg:text-2xl text-white" />,
    },
    {
      heading: ordersStats?.orderPaymentDetailsPaymentStatusPending || 0,
      label: "Orders Pending",
      icon: (
        <IoHourglassOutline className="text-base sm:text-lg lg:text-xl text-white" />
      ),
    },
    {
      heading: ordersStats.orderCompleted || 0,
      label: "Orders Completed",
      icon: (
        <SiTicktick className="text-base sm:text-lg lg:text-xl text-white" />
      ),
    },
    {
      heading: ordersStats.orderAwaitingApproval || 0,
      label: "Orders Awaiting Approval",
      icon: (
        <SiTicktick className="text-base sm:text-lg lg:text-xl text-white" />
      ),
    },
    {
      heading: ordersStats.paymentConfirmed || 0,
      label: "Orders Payment Confirmed",
      icon: (
        <SiTicktick className="text-base sm:text-lg lg:text-xl text-white" />
      ),
    },
    {
      heading: "$" + ordersStats.totalOrderPrice.toFixed(2),
      label: "Total Income",
      icon: (
        <HiOutlineCurrencyDollar className="text-lg sm:text-xl lg:text-2xl text-white" />
      ),
    },
  ];

  const formatTimestamp = (timestamp: string): string => {
    const date = new Date(timestamp);

    const currentYear = new Date().getFullYear();

    const month = date.toLocaleString("default", { month: "long" });
    const day = date.getDate();
    const year = date.getFullYear();
    const hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const formattedHours = hours % 12 || 12;

    let formattedDate = `${month} ${day}`;
    if (year !== currentYear) {
      formattedDate += `, ${year}`;
    }
    formattedDate += `, ${formattedHours}:${minutes}${ampm}`;

    return formattedDate;
  };

  return (
    <main className="font-raleway">
      <div className="flex flex-col gap-8 px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-8">
        <span className="flex flex-col gap-0.5 lg:gap-1">
          <h3 className="text-[15px] xs:text-[17px] sm:text-lg md:text-[22px] font-semibold">
            Hey, {userData?.profile?.firstname}!
          </h3>
          <p className="text-[13px] sm:text-[15px] text-[#5F5F5F] dark:text-gray-300 leading-snug">
            {`Start your day by checking today's orders and updates`}
          </p>
        </span>

        <span className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 pb-4">
          {cards.map((card, index) => (
            <div
              key={index}
              className="w-full bg-white dark:bg-[#1a1a1a] flex justify-between items-start gap-4 p-4 md:p-5 lg:p-7 rounded-2xl border border-gray-400 dark:border-gray-500"
            >
              <div className="flex gap-2 items-center">
                <div className="h-10 sm:h-12 md:h-14 w-10 sm:w-12 md:w-14 flex items-center justify-center rounded-xl bg-primary">
                  {card.icon}
                </div>
                <span className="flex flex-col gap-[2px] lg:gap-[3px]">
                  <h6 className="text-[15px] xs:text-[17px] sm:text-lg md:text-[22px] font-semibold dark:text-white tracking-wide dark:tracking-wider">
                    {card.heading}
                  </h6>
                  <p className="text-[11px] sm:text-xs md:text-[13px] leading-snug text-gray-500 dark:text-gray-300 tracking-wide">
                    {card.label}
                  </p>
                </span>
              </div>
            </div>
          ))}
        </span>
      </div>

      <div className="px-4 py-4 sm:py-6 lg:px-8 lg:py-10 xl:px-16 xl:py-10 bg-[#EDEDED] dark:bg-[#1a1a1a]">
        <div className="flex flex-col gap-4 md:gap-6 p-4 md:p-6 xl:p-9 rounded-3xl bg-white dark:bg-[#121212]">
          <section className="flex flex-col gap-5">
            <span className="flex flex-col gap-1 lg:gap-1.5">
              <h3 className="text-[15px] xs:text-[17px] sm:text-lg md:text-[22px] font-semibold">
                Order List
              </h3>
              <p className="text-[13px] sm:text-[15px] text-[#5F5F5F] dark:text-gray-300 leading-snug">
                View and manage all requests and transaction with details on
                status, payment, and users.
              </p>
            </span>

            <span className="flex gap-1.5 xs:justify-between">
              <span className="flex gap-1.5 xs:justify-between">
                <div className="flex items-center gap-1 py-2 px-2 sm:py-[10px] sm:px-[14px] rounded-lg bg-[#E5E5E5] dark:bg-[#1a1a1a] min-w-0 flex-1">
                  <PiMagnifyingGlass className="text-sm" />
                  <input
                    id="search"
                    type="text"
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                    }}
                    className="w-full focus:outline-none text-[13px] sm:text-sm bg-transparent"
                    placeholder="Search by name, platform, or category..."
                  />
                  {search && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 p-1"
                      onClick={() => setSearch("")}
                    >
                      x
                    </Button>
                  )}
                </div>
              </span>

              <div className="flex items-center gap-2 w-fit py-2 px-2 sm:py-[10px] sm:px-[14px] rounded-lg bg-[#E5E5E5] dark:bg-[#1a1a1a] cursor-pointer">
                <IoFilterSharp className="text-base" />
                <p className="text-[13px] font-medium">Filter</p>
              </div>
            </span>
          </section>

          <section className="overflow-x-auto scrollbar-hide">
            <Table className="min-w-[650px] xs:min-w-[700px] sm:min-w-[850px] mb-2">
              <TableHeader>
                <TableRow className="text-gray-400 text-[11px] sm:text-[12px] lg:text-[13px]">
                  <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                    ORDER DETAILS
                  </TableHead>
                  <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                    {userData.accountType === "influencing"
                      ? "BRAND"
                      : "INFLUENCER"}
                  </TableHead>
                  <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                    DATE & TIME
                  </TableHead>
                  <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                    PAYMENT STATS
                  </TableHead>
                  <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                    ORDER STATUS
                  </TableHead>
                  <TableHead className="text-right text-[11px] sm:text-[12px] lg:text-[13px]">
                    AMOUNT PAID
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      <div className="flex justify-center items-center">
                        <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full"></div>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : filteredOrders.length > 0 ? (
                  filteredOrders.map((item, index) => (
                    <Dialog
                      key={index}
                      open={openDialog === item.orderId}
                      onOpenChange={(isOpen) => {
                        if (!isOpen) {
                          setOpenDialog(null);
                        }
                      }}
                    >
                      <DialogTrigger asChild>
                        <TableRow
                          className="cursor-pointer"
                          onClick={() => setOpenDialog(item.orderId)}
                        >
                          <TableCell className="font-semibold py-4 md:py-5 text-[11px] sm:text-[12px] lg:text-[13px]">
                            <Link
                              className="flex items-center  w-fit gap-2 hover:underline"
                              href={`/user/${
                                item?.executor?._id || item?.createdBy?._id
                              }`}
                            >
                              <span className="flex gap-1 sm:gap-1.5 items-center w-fit">
                                <AvatarComp
                                  className="h-5 w-5 sm:h-6 rounded-[2px] border-0 sm:w-6"
                                  avatar={item.package.display}
                                />
                                <span>
                                  {item.package.service?.[0]?.platform || ""},{" "}
                                  {item.package.service?.[0]?.category || ""}
                                </span>
                              </span>
                            </Link>
                          </TableCell>
                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px] font-semibold">
                            <span className="flex gap-1 sm:gap-1.5 items-center w-fit">
                              <AvatarComp
                                className="h-5 w-5 sm:h-6 sm:w-6"
                                isActive={
                                  item.executor?.isActive ||
                                  item.createdBy?.isActive ||
                                  false
                                }
                                avatar={
                                  item.executor?.avatar ||
                                  item.createdBy?.avatar ||
                                  ""
                                }
                              />

                              <p>
                                {(item.executor?.profile?.firstname ||
                                  item.createdBy?.profile?.firstname) ??
                                  "No name"}{" "}
                                {item.executor?.profile?.lastname ||
                                  item.createdBy?.profile?.lastname ||
                                  ""}
                              </p>
                              {item.createdBy?._id === userData.id && (
                                <span className="text-[10px] bg-primary text-white px-2 py-1 rounded-full">
                                  My Order
                                </span>
                              )}
                            </span>
                          </TableCell>

                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px] text-gray-400">
                            {formatTimestamp(item?.createdAt)}
                          </TableCell>

                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px]">
                            <span
                              className={`px-3 py-1.5 rounded-2xl font-medium ${
                                item.paymentDetails.paymentStatus === "paid"
                                  ? "text-green-600 bg-green-100 dark:bg-green-300"
                                  : item.paymentDetails.paymentStatus ===
                                    "pending"
                                  ? "text-blue-600 bg-blue-100 dark:bg-blue-300"
                                  : item.paymentDetails.paymentStatus ===
                                    "waiting"
                                  ? "text-gray-600 bg-gray-200 dark:bg-gray-300"
                                  : item.paymentDetails.paymentStatus ===
                                    "reversed"
                                  ? "text-yellow-600 bg-yellow-100 dark:bg-yellow-300"
                                  : item.paymentDetails.paymentStatus ===
                                    "failed"
                                  ? "text-red-600 bg-red-100 dark:bg-red-300"
                                  : ""
                              }`}
                            >
                              {item.paymentDetails.paymentStatus}
                            </span>
                          </TableCell>

                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px]">
                            <span
                              className={`px-3 py-1.5 rounded-2xl font-medium ${
                                item.status === "approved"
                                  ? "text-green-600 bg-green-100 dark:bg-green-300"
                                  : item.status === "stage"
                                  ? "text-blue-600 bg-blue-100 dark:bg-blue-300"
                                  : item.status === "declined"
                                  ? "text-red-600 bg-red-100 dark:bg-red-300"
                                  : ""
                              }`}
                            >
                              {item.status}
                            </span>
                          </TableCell>

                          <TableCell className="text-right text-[11px] sm:text-[12px] lg:text-[13px] font-medium">
                            ${(item?.price ?? 0).toLocaleString()}
                          </TableCell>
                        </TableRow>
                      </DialogTrigger>

                      <OrderDialog
                        orderId={item.orderId}
                        isOpen={openDialog === item.orderId}
                      />
                    </Dialog>
                  ))
                ) : (
                  <TableRow className="border  w-full ">
                    <TableCell
                      colSpan={6}
                      className="text-[11px] border border-[red] w-full flex items-center flex-col justify-center sm:text-[12px] lg:text-[13px] font-medium py-4 md:py-5"
                    >
                      No available orders
                      <Button variant={"ghost"} onClick={initializeData}>
                        Refresh
                      </Button>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </section>
          {/* {packages && packages.length > 0 && ( */}
          <div className="mt-8 flex justify-center">
            <PaginationComp
              currentPage={paginationData.currentPage}
              totalPages={paginationData.totalPages}
              onPageChange={handlePageChange}
            />
          </div>
          {/* )} */}
        </div>
      </div>
    </main>
  );
};

export default OrdersPage;
