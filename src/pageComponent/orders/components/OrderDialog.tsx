"use client";

import { useState } from "react";
import Image from "next/image";
import {
  DialogContent,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MdOutlineDone } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { TbMessage } from "react-icons/tb";
import { TfiReload } from "react-icons/tfi";
import { PiInfo } from "react-icons/pi";

const OrderDialog = () => {
  const [user, setUser] = useState("influencer");  // MESHACKKK!!! switch to "customer" to see the dialog's look for customers. You can delete this comment when you're done reading 💘
  const [orderStatus, setOrderStatus] = useState("Pending");

  const handleOrderInProgress = () => {
    setOrderStatus("In Progress");
  };
  const handleOrderCancel = () => {};

  const handleOrderCompleted = () => {
    setOrderStatus("Completed");
  };

  return (
    <DialogContent className="max-w-full sm:max-w-xl md:max-w-2xl lg:max-w-2xl py-3 sm:py-6 px-4 xs:px-7 sm:px-9 md:px-12 sm:!rounded-3xl">
      <DialogTitle />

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
          <span className="text-[13px] md:text-sm font-semibold">Pending</span>
          <span className="text-[13px] md:text-sm font-semibold">
            In Progress
          </span>
          <span className="text-[13px] md:text-sm font-semibold">
            Completed
          </span>
        </div>
      </section>

      <section className="grid gap-4 ">
        <span className="flex flex-col sm:flex-row gap-2 xs:gap-3 sm:gap-0 justify-between sm:items-end">
          <div className="flex gap-1.5 xs:gap-2">
            <div className="h-36 w-40 xs:h-40 xs:w-48 relative">
              <Image
                src="/dummy_image.jpg"
                fill
                className="object-cover rounded-xl"
                alt="order image"
              />
            </div>

            {orderStatus !== "Pending" && (
              <p
                className={`py-[1px] px-2 sm:px-2.5 h-fit rounded-2xl border-2 text-[11px] xs:text-xs sm:text-[13px] text-black ${
                  orderStatus === "In Progress"
                    ? "border-red-400 bg-red-100 dark:bg-red-300"
                    : orderStatus === "Completed"
                    ? "border-green-400 bg-green-300"
                    : ""
                }`}
              >
                {orderStatus === "In Progress"
                  ? "2 days left"
                  : orderStatus === "Completed"
                  ? "Completed"
                  : ""}
              </p>
            )}
          </div>

          <Button className="flex gap-1 px-2.5 h-8 xs:w-fit xs:ml-auto">
            <TbMessage />
            <p className="text-xs">
              Chat{" "}
              {user === "influencer"
                ? "Customer"
                : user === "customer"
                ? "Influencer"
                : ""}
            </p>
          </Button>
        </span>

        <div className="flex flex-col gap-7 sm:gap-10 pt-2 xs:pt-3 sm:pt-5 pb-1 sm:pb-2">
          <div className="grid grid-cols-2 gap-5 sm:gap-7">
            <span className="flex flex-col gap-1">
              <p className="text-xs md:text-sm text-gray-500">Platform</p>
              <h3 className="text-[15px] md:text-base font-semibold">
                Instagram
              </h3>
            </span>
            <span className="flex flex-col gap-1">
              <p className="text-xs md:text-sm text-gray-500">Category</p>
              <h3 className="text-[15px] md:text-base font-semibold">Reel</h3>
            </span>
            <span className="flex flex-col gap-1">
              <p className="text-xs md:text-sm text-gray-500">Delivery time</p>
              <h3 className="text-[15px] md:text-base font-semibold">3 days</h3>
            </span>
            <span className="flex flex-col gap-1">
              <p className="text-xs md:text-sm text-gray-500">Price</p>
              <div className="flex gap-2">
                <h3 className="text-[15px] md:text-base font-semibold">$300</h3>

                <div className="flex flex-col sm:flex-row gap-1.5 sm:gap-1">
                  <p className="px-2.5 py-0.5 rounded-2xl font-semibold text-green-700 bg-green-300 dark:bg-green-400 text-xs sm:text-sm">
                    Success
                  </p>

                  {user === "customer" && orderStatus === "Pending" && (
                    <span className="flex gap-1.5 items-center text-xs sm:text-sm text-[#FBB138] font-medium cursor-pointer">
                      <p>Try again</p>
                      <TfiReload />
                    </span>
                  )}
                </div>
              </div>
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-xs md:text-sm text-gray-500">Description</p>
            <p className="text-xs sm:text-[13px] font-medium">
              I like to post videos on tiktok that are either about New Zealand
              or capturing my life in the moment. I gained a lot of my following
              due to my resemblance to Emma Chamberlain, but my followers stayed
              due to my content being interesting as I am from...
            </p>
          </div>
        </div>
      </section>

      <DialogFooter className="!justify-start">
        {orderStatus === "Pending" ? (
          user === "influencer" ? (
            <span className="flex gap-2 md:gap-3">
              <Button className="flex gap-1.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 h-8 md:h-9 px-3 sm:px-4">
                <RxCross2 className="text-red-600" />
                <p className="text-[13px] md:text-sm text-red-600">Decline</p>
              </Button>
              <Button
                className="flex gap-1.5 bg-green-700 hover:bg-green-600 h-8 md:h-9 px-3 sm:px-4"
                onClick={handleOrderInProgress}
              >
                <MdOutlineDone />
                <p className="text-[13px] md:text-sm">Approve</p>
              </Button>
            </span>
          ) : user === "customer" ? (
            <p className="text-[11px] xs:text-xs text-center text-gray-500 leading-snug sm:leading-normal">
              Waiting for Influencer's choice, if approved status is changed to
              “In Progress”, if declined order is canceled and status changes to
              “Declined.”
            </p>
          ) : null
        ) : orderStatus === "In Progress" ? (
          user === "influencer" ? (
            <span className="flex flex-col gap-2">
              <div className="flex gap-2 sm:gap-3">
                <input
                  type="number"
                  className="rounded-md border-2 border-gray-300 dark:border-gray-500 outline-gray-400 dark:outline-none text-xs sm:text-[13px] h-8 md:h-9 px-2"
                  placeholder="Enter 6-digit code"
                />
                <Button
                  className="bg-green-700 hover:bg-green-600 h-8 md:h-9 px-3 sm:px-4"
                  onClick={handleOrderCompleted}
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
          ) : user === "customer" ? (
            <p className="text-[11px] xs:text-xs text-center text-gray-500 leading-snug sm:leading-normal">
              The influencer has accepted your order, it's currently in progress
              and will be completed within delivery time.
            </p>
          ) : null
        ) : null}
      </DialogFooter>
    </DialogContent>
  );
};

export default OrderDialog;