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

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import OrderDialog from "./components/OrderDialog";

const OrdersPage = () => {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const userData = useSelector((state: RootState) => state.auth);
  const [user, setUser] = useState("customer");

  const [orders, setOrders] = useState([
    {
      order: "Instagram Reel",
      customer: { profile: "/feedbackman.png", name: "Darrell Steward" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Pending",
      status: "Approved",
      total: 250,
    },
    {
      order: "Twitter Post",
      customer: { profile: "/feedbackman.png", name: "Darrell Steward" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Reversed",
      status: "Pending",
      total: 150,
    },
    {
      order: "Instagram Reel",
      customer: { profile: "/feedbackman.png", name: "Darrell Steward" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Waiting",
      status: "Pending",
      total: 350,
    },
    {
      order: "Youtube Short",
      customer: { profile: "/feedbackman.png", name: "Darrell Steward" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Success",
      status: "Pending",
      total: 450,
    },
    {
      order: "Facebook Post",
      customer: { profile: "/feedbacklady.png", name: "Margaret Lowell" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Success",
      status: "Declined",
      total: 550,
    },
    {
      order: "Twitter Live",
      customer: { profile: "/feedbackman.png", name: "Darrell Steward" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Failed",
      status: "Pending",
      total: 200,
    },
    {
      order: "Youtube Short",
      customer: { profile: "/feedbacklady.png", name: "Margaret Lowell" },
      date: "April 19, 8:01 AM",
      paymentStatus: "Waiting",
      status: "Pending",
      total: 300,
    },
  ]);

  const [filteredOrders, setFilteredOrders] = useState(orders);

  const handleOrdersFilter = useCallback(
    (filter: string) => {
      if (!filter) {
        setFilteredOrders(orders);
        return;
      }

      const lowerCaseFilter = filter.toLowerCase();

      const result = orders.filter(
        (item) =>
          item.order.toLowerCase().includes(lowerCaseFilter) ||
          item.customer.name.toLowerCase().includes(lowerCaseFilter) ||
          String(item.date).toLowerCase().includes(lowerCaseFilter) ||
          String(item.total).toLowerCase().includes(lowerCaseFilter)
      );

      setFilteredOrders(result);
    },
    [orders]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    handleOrdersFilter(debouncedSearch);
  }, [debouncedSearch, handleOrdersFilter]);

  const cards = [
    {
      heading: 137,
      label: "Total Orders",
      icon: <TbReceipt className="text-lg sm:text-xl lg:text-2xl text-white" />,
    },
    {
      heading: 29,
      label: "Orders in Progress",
      icon: (
        <IoHourglassOutline className="text-base sm:text-lg lg:text-xl text-white" />
      ),
    },
    {
      heading: 96,
      label: "Orders Completed",
      icon: (
        <SiTicktick className="text-base sm:text-lg lg:text-xl text-white" />
      ),
    },
    {
      heading: "$" + (25).toFixed(2),
      label: "Total Income",
      icon: (
        <HiOutlineCurrencyDollar className="text-lg sm:text-xl lg:text-2xl text-white" />
      ),
    },
  ];

  return (
    <main className="font-raleway">
      <div className="flex flex-col gap-8 px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-8">
        <span className="flex flex-col gap-0.5 lg:gap-1">
          <h3 className="text-[15px] xs:text-[17px] sm:text-lg md:text-[22px] font-semibold">
            Hey, {userData?.profile?.firstname}!
          </h3>
          <p className="text-[11px] sm:text-[12px] xs:text-xs md:text-[13px] text-[#5F5F5F] dark:text-gray-400 leading-snug">
            Start your day by checking today&apos;s tasks and updates
          </p>
        </span>

        <span className="flex flex-wrap xs:grid xs:grid-cols-2 lg:flex lg:flex-nowrap gap-4 lg:gap-6 pb-4">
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
                  <p className="text-[11px] sm:text-xs md:text-[13px] leading-snug text-gray-500 dark:text-gray-400 tracking-wide">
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
              <p className="text-[11px] xs:text-xs md:text-[13px] text-[#5F5F5F] dark:text-gray-400 leading-snug">
                View and manage all requests and transaction with details on
                status, payment, and users.
              </p>
            </span>

            <span className="flex gap-1.5 xs:justify-between">
              <div className="flex items-center gap-1 py-2 px-2 sm:py-[10px] sm:px-[14px] rounded-lg bg-[#E5E5E5] dark:bg-[#1a1a1a] min-w-0">
                <PiMagnifyingGlass className="text-sm" />
                <input
                  id="search"
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                  }}
                  className="focus:outline-none text-xs bg-transparent"
                  placeholder="Search order..."
                />
              </div>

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
                    {user === "influencer" && "CUSTOMER"}
                    {user === "customer" && "INFLUENCER"}
                  </TableHead>
                  <TableHead className="text-[11px] sm:text-[12px] lg:text-[13px]">
                    DATE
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
                {filteredOrders.length != 0 ? (
                  filteredOrders.map((item, index) => (
                    <Dialog key={index}>
                      <DialogTrigger asChild>
                        <TableRow className="cursor-pointer">
                          <TableCell className="font-semibold py-4 md:py-5 text-[11px] sm:text-[12px] lg:text-[13px]">
                            {item.order}
                          </TableCell>
                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px] font-semibold">
                            <span className="flex gap-1 sm:gap-1.5 items-center w-fit">
                              <Avatar className="h-5 w-5 sm:h-6 sm:w-6">
                                <AvatarImage src={item.customer.profile} />
                                <AvatarFallback className="bg-gray-200">
                                  <FaUserAlt className="text-gray-400" />
                                </AvatarFallback>
                              </Avatar>
                              <p>{item.customer.name}</p>
                            </span>
                          </TableCell>

                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px] text-gray-400">
                            {item.date}
                          </TableCell>

                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px]">
                            <span
                              className={`px-3 py-1.5 rounded-2xl font-medium ${
                                item.paymentStatus === "Success"
                                  ? "text-green-600 bg-green-100 dark:bg-green-300"
                                  : item.paymentStatus === "Pending"
                                  ? "text-blue-600 bg-blue-100 dark:bg-blue-300"
                                  : item.paymentStatus === "Waiting"
                                  ? "text-gray-600 bg-gray-200 dark:bg-gray-300"
                                  : item.paymentStatus === "Reversed"
                                  ? "text-yellow-600 bg-yellow-100 dark:bg-yellow-300"
                                  : item.paymentStatus === "Failed"
                                  ? "text-red-600 bg-red-100 dark:bg-red-300"
                                  : ""
                              }`}
                            >
                              {item.paymentStatus}
                            </span>
                          </TableCell>

                          <TableCell className="text-[11px] sm:text-[12px] lg:text-[13px]">
                            <span
                              className={`px-3 py-1.5 rounded-2xl font-medium ${
                                item.status === "Approved"
                                  ? "text-green-600 bg-green-100 dark:bg-green-300"
                                  : item.status === "Pending"
                                  ? "text-blue-600 bg-blue-100 dark:bg-blue-300"
                                  : item.status === "Declined"
                                  ? "text-red-600 bg-red-100 dark:bg-red-300"
                                  : ""
                              }`}
                            >
                              {item.status}
                            </span>
                          </TableCell>

                          <TableCell className="text-right text-[11px] sm:text-[12px] lg:text-[13px] font-medium">
                            ${item.total.toFixed(2)}
                          </TableCell>
                        </TableRow>
                      </DialogTrigger>
                      
                      <OrderDialog />
                    </Dialog>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="text-[11px] sm:text-[12px] lg:text-[13px] font-medium sm:text-center py-4 md:py-5"
                    >
                      No available orders
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </section>
        </div>
      </div>
    </main>
  );
};

export default OrdersPage;