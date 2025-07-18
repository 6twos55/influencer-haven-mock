"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MdOutlineDone, MdCheckCircle } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { TfiReload } from "react-icons/tfi";
import { PiInfo, PiChatCircleText, PiArrowUpRight } from "react-icons/pi";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../../utils/apiRequest";
import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import { SingleOrder } from "../../../../utils/type";
import AvatarComp from "@/modules/AvatarComp";
import { RenderStars } from "@/modules/RenderRating";
import Link from "next/link";
import { useChatContext } from "@/components/provider/ChatContext";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import OrderDialogSkeleton from "./OrderDialogSkeleton";

const OrderDialog = ({
  orderId,
  isOpen,
}: {
  orderId: string;
  isOpen: boolean;
}) => {
  const [orderStatus, setOrderStatus] = useState("Pending");
  const [orderData, setOrderData] = useState<SingleOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { setSelectedChat } = useChatContext();
  const [messageLoading, setMessageLoading] = useState<boolean>(false);
  const router = useRouter();
  const [clamCode, setClamCode] = useState<string>("");

  useEffect(() => {
    const fetchOrderData = async () => {
      setLoading(true);
      try {
        const response = await apiRequest("GET", `/order/${orderId}`);
        if (response.success) {
          setOrderData(response.data);
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to fetch order data.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    if (isOpen && orderId) {
      fetchOrderData();
    }
  }, [isOpen, orderId, toast]);

  useEffect(() => {
    if (orderData) {
      if (orderData.accepted === null && orderData.completed === null) {
        setOrderStatus("Pending");
      } else if (orderData.accepted === true && orderData.completed === null) {
        setOrderStatus("In Progress");
      } else if (orderData.accepted === true && orderData.completed === true) {
        setOrderStatus("Completed");
      } else if (orderData.accepted === false) {
        setOrderStatus("Declined");
      }
    }
  }, [orderData]);

  const handleAcceptOrDeclineOrder = async (decision: boolean) => {
    setIsLoading(true);
    try {
      const payload = {
        acceptance: decision,
      };
      const response = await apiRequest(
        "POST",
        `/order/approval/${orderId}`,
        payload
      );
      if (response.success) {
        const updatedOrder = await apiRequest("GET", `/order/${orderId}`);
        setOrderData(updatedOrder.data);
      } else {
        toast({
          title: "Error",
          description: response.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to accept or decline the order.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOrderCompleted = async () => {
    setIsLoading(true);
    try {
      const payload = {
        finalizationCode: clamCode,
      };
      const response = await apiRequest(
        "POST",
        `/order/claim/${orderId}`,
        payload
      );
      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        const updatedOrder = await apiRequest("GET", `/order/${orderId}`);
        setOrderData(updatedOrder.data);
      } else {
        toast({
          title: "Error",
          description: response.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to complete the order.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const conversationStarter = async () => {
    if (messageLoading) return;
    setMessageLoading(true);
    try {
      const res = await apiRequest(
        "POST",
        `/message/${orderData?.createdBy?._id || orderData?.executor?._id}`
      );
      if (res.success && res.data?.conversationId) {
        setSelectedChat(
          res.data.conversationId,
          orderData?.createdBy?._id || orderData?.executor?._id || null,
          orderData?.executor?.avatar || orderData?.createdBy?.avatar || null,
          orderData?.executor?.profile?.firstname ||
            orderData?.createdBy?.profile?.firstname ||
            null,
          orderData?.executor?.profile?.lastname ||
            orderData?.createdBy?.profile?.lastname ||
            null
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

  const handleCancelStoreAndRoute = () => {
    router.push(`/package-order/${orderId}`);
  };

  if (loading) {
    return <OrderDialogSkeleton />;
  }

  if (!orderData) {
    return (
      <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-2xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
        <DialogTitle />
        <DialogDescription />
        <div className="flex justify-center items-center h-40">
          <p>No order data found.</p>
        </div>
      </DialogContent>
    );
  }

  return (
    <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-2xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
      <DialogTitle />
      <DialogDescription />

      <div className="max-h-[70vh] overflow-y-auto">
        <section className="flex flex-col gap-1.5 sm:gap-2">
          <div className="flex items-center justify-between mt-4 mx-2 sm:mx-3 md:mx-5">
            <div className="w-3 h-3 rounded-full bg-primary" />

            <div
              className={`flex-1 h-[1.6px] mx-1.5 transition-all duration-700 ${
                orderStatus === "Pending" ? "bg-gray-300" : "bg-primary"
              }`}
            />

            <div
              className={`w-3 h-3 rounded-full transition-all duration-700 ${
                orderStatus === "Pending" ? "bg-gray-300" : "bg-primary"
              }`}
            />

            <div
              className={`flex-1 h-[1.6px] mx-1.5 transition-all duration-700 ${
                orderStatus === "Completed" ? "bg-primary" : "bg-gray-300"
              }`}
            />

            <div
              className={`w-3 h-3 rounded-full transition-all duration-700 ${
                orderStatus === "Completed" ? "bg-primary" : "bg-gray-300"
              }`}
            />
          </div>

          <div className="flex justify-between">
            <span className="text-[13px] md:text-sm font-semibold">
              Pending
            </span>
            <span className="text-[13px] md:text-sm font-semibold">
              In Progress
            </span>
            <span className="text-[13px] md:text-sm font-semibold">
              Completed
            </span>
          </div>
        </section>

        {orderStatus === "Completed" && (
          <div className="flex items-center justify-center gap-2 text-green-600 my-3">
            <MdCheckCircle className="text-lg" />
            <p className="text-sm font-semibold">Completed successfully</p>
          </div>
        )}

        <p className="text-xs items-center justify-center flex my-3 sm:text-sm font-semibold text-gray-500">
          Created on:{" "}
          {new Date(orderData.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        <div className="flex justify-between items-center mt-3 p-2 rounded-lg bg-gray-100 dark:bg-gray-900">
          <p className="text-xs sm:text-sm text-gray-500">
            Your payment of{" "}
            <span className="text-black dark:text-white font-semibold">
              ${(orderData.price ?? 0).toLocaleString()}
            </span>{" "}
            was{" "}
            <span
              className={`${
                orderData.paymentDetails.paymentStatus === "paid"
                  ? "text-green-600"
                  : orderData.paymentDetails.paymentStatus === "waiting"
                  ? "text-yellow-600"
                  : "text-red-600"
              } font-semibold`}
            >
              {orderData.paymentDetails.paymentStatus}
            </span>
          </p>

          {orderData.paymentDetails.paymentStatus === "Failed" && (
            <span
              onClick={handleCancelStoreAndRoute}
              className="flex hover:underline gap-1 items-center text-xs sm:text-sm text-[#FBB138] font-medium cursor-pointer"
            >
              <p>Try again</p>
              <PiArrowUpRight />
            </span>
          )}
        </div>

        <p className="text-xs font-bold md:text-sm text-primary mt-5 mb-2 opacity-[0.7]">
          PACKAGE DETAILS
        </p>

        <section className="flex flex-col gap-5 sm:flex-row">
          <div className="h-48 w-full sm:w-48 relative">
            <Image
              src={orderData.packageImage || "/dummy_image.jpg"}
              height={1000}
              width={1000}
              className="object-cover h-full w-full rounded-xl"
              alt="order image"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-5">
              <span className="flex flex-col gap-1">
                <p className="text-xs md:text-sm text-gray-500">Platform</p>
                <h3 className="text-[15px] md:text-base font-semibold">
                  {orderData.package.service[0]?.platform}
                </h3>
              </span>
              <span className="flex flex-col gap-1">
                <p className="text-xs md:text-sm text-gray-500">Category</p>
                <h3 className="text-[15px] md:text-base font-semibold">
                  {orderData.package.service[0]?.category}
                </h3>
              </span>
              <span className="flex flex-col gap-1">
                <p className="text-xs md:text-sm text-gray-500">
                  Delivery time
                </p>
                <h3 className="text-[15px] md:text-base font-semibold">
                  {orderData.duration} days
                </h3>
              </span>
              <span className="flex flex-col gap-1">
                <p className="text-xs md:text-sm text-gray-500">Price</p>
                <div className="flex items-center gap-2">
                  <h3 className="text-[15px] md:text-base font-semibold">
                    ${(orderData.price ?? 0).toLocaleString()}
                  </h3>

                  <p
                    className={`px-2 py-0.5 rounded-full text-xs sm:text-sm ${
                      orderData.paymentDetails.paymentStatus === "paid"
                        ? "text-green-700 bg-green-300 dark:bg-green-400"
                        : orderData.paymentDetails.paymentStatus === "waiting"
                        ? "text-yellow-700 bg-red-300 dark:bg-yellow-400"
                        : "text-red-700 bg-red-300 dark:bg-red-400"
                    }`}
                  >
                    {orderData.paymentDetails.paymentStatus}
                  </p>
                </div>
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs md:text-sm text-gray-500">Description</p>
              <p className="text-xs sm:text-[13px] font-medium">
                {orderData.package.description}
              </p>
            </div>
          </div>
        </section>

        <p className="text-xs font-bold md:text-sm text-primary mt-5 mb-2 opacity-[0.7]">
          PROFILE
        </p>

        <section className="flex gap-1 py-2 px-4 rounded-lg border justify-between border-[#888] sm:gap-1.5 items-center w-full ">
          <div className="flex items-start gap-3">
            <AvatarComp
              className="h-10 w-10 sm:h-12 sm:w-12"
              avatar={
                orderData.executor?.avatar || orderData.createdBy?.avatar || ""
              }
            />

            <div className="flex items-start flex-col">
              <Link
                href={`/user/${
                  orderData.executor?._id || orderData.createdBy?._id
                }`}
                className="hover:underline text-sm sm:text-base font-semibold line-clamp-1"
              >
                {(orderData.executor?.profile?.firstname ||
                  orderData.createdBy?.profile?.firstname) ??
                  "No name"}{" "}
                {orderData.executor?.profile?.lastname ||
                  orderData.createdBy?.profile?.lastname ||
                  ""}
              </Link>
              <span className="text-xs mb-1 sm:text-[13px] line-clamp-1 text-gray-500">
                @
                {orderData.executor?.profile?.username ||
                  orderData.createdBy?.profile?.username ||
                  "No username"}
              </span>
              <div className="flex items-center gap-1">
                <RenderStars
                  size={10}
                  rating={
                    orderData.executor?.profile?.averageRating ||
                    orderData.createdBy?.profile?.averageRating ||
                    0
                  }
                />
                <div className="rounded-full p-0.5 bg-[#88888874] "></div>
                <span className="text-xs sm:text-[13px] text-gray-500">
                  {orderData.executor?.profile?.averageRating ||
                    orderData.createdBy?.profile?.averageRating ||
                    0}{" "}
                </span>
              </div>
            </div>
          </div>
          <Button
            onClick={conversationStarter}
            size="icon"
            variant="ghost"
            className="ml-auto"
          >
            {messageLoading ? (
              <Loader2 className="animate-spin text-gray-500" />
            ) : (
              <PiChatCircleText />
            )}
          </Button>
        </section>

        {orderData?.metaData?.note && (
          <>
            <p className="text-xs font-bold md:text-sm text-primary mt-5 mb-2 opacity-[0.7]">
              NOTE
            </p>
            <p className="text-xs sm:text-[13px] font-medium mb-3">
              {orderData?.metaData?.note}
            </p>
          </>
        )}
      </div>

      <DialogFooter className=" border-t border-[#888] pt-3">
        {orderStatus === "Pending" ? (
          <>
            {orderData.canApprove ? (
              <div className="flex flex-col w-full items-center justify-center">
                <span className="flex gap-2 md:gap-3">
                  <Button
                    disabled={isLoading}
                    onClick={() => handleAcceptOrDeclineOrder(false)}
                    className="flex gap-1.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 h-8 md:h-9 px-3 sm:px-4"
                  >
                    <RxCross2 className="text-red-600" />
                    <p className="text-[13px] md:text-sm text-red-600">
                      Decline
                    </p>
                  </Button>
                  <Button
                    disabled={isLoading}
                    className="flex gap-1.5 bg-green-700 hover:bg-green-600 h-8 md:h-9 px-3 sm:px-4"
                    onClick={() => handleAcceptOrDeclineOrder(true)}
                  >
                    <MdOutlineDone />
                    <p className="text-[13px] md:text-sm">Approve</p>
                  </Button>
                </span>
                <span className="flex mt-2 items-center gap-1 text-blue-400">
                  <PiInfo />
                  <p className="text-xs leading-tight sm:leading-normal">
                    Once you approve the order, it will be marked as "In
                    Progress".
                  </p>
                </span>
              </div>
            ) : (
              <p className="text-[11px] xs:text-xs text-center text-gray-500 leading-snug sm:leading-normal">
                Waiting for Influencer's choice, if approved status is changed
                to “In Progress”, if declined order is canceled and status
                changes to “Declined.”
              </p>
            )}
          </>
        ) : orderStatus === "In Progress" ? (
          <>
            {orderData.canApprove && orderData.accepted ? (
              <span className="flex flex-col gap-2">
                <div className="flex gap-2 sm:gap-3">
                  <input
                    type="text"
                    value={clamCode}
                    onChange={(e) => setClamCode(e.target.value)}
                    className="rounded-md border-2 border-gray-300 dark:border-gray-500 outline-gray-400 dark:outline-none  text-[16px] h-8 md:h-9 px-2"
                    placeholder="Enter 6-digit code"
                  />
                  <Button
                    className="bg-green-700 hover:bg-green-600 h-8 md:h-9 px-3 sm:px-4"
                    onClick={handleOrderCompleted}
                    disabled={isLoading}
                  >
                    <p className="text-[13px] sm:text-sm">Complete</p>
                  </Button>
                </div>
                <div className="flex items-center gap-1 text-blue-400">
                  <PiInfo />
                  <p className="text-xs leading-tight sm:leading-normal">
                    Ask the customer for a 6-digit code to confirm completion.
                  </p>
                </div>
              </span>
            ) : (
              <p className="text-[11px] xs:text-xs text-center text-gray-500 leading-snug sm:leading-normal">
                The influencer has accepted your order, it's currently in
                progress and will be completed within delivery time.
              </p>
            )}
          </>
        ) : orderStatus === "Declined" ? (
          <p className="text-center text-red-600">Order Declined</p>
        ) : null}
      </DialogFooter>
    </DialogContent>
  );
};

export default OrderDialog;
