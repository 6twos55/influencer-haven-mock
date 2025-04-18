import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import React from "react";

const DeleteAccount = () => {
  return (
    <>
      <p className="font-semibold text-[15px] mb-8">Activity Log</p>

      <div className="flex flex-col gap-10">
        <span className="flex justify-between">
          <div className="flex flex-col gap-1.5">
            <p className="font-medium">Google Chrome 112</p>
            <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
              Active 2h ago
            </p>
          </div>

          <Button className="text-[13px] xl:text-sm">Remove</Button>
        </span>

        <span className="flex justify-between">
          <div className="flex flex-col gap-1.5">
            <p className="font-medium">iPhone 12</p>
            <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
              Active 30m ago
            </p>
          </div>

          <Button className="text-[13px] xl:text-sm">Remove</Button>
        </span>

        <span className="flex justify-between">
          <div className="flex flex-col gap-1.5">
            <p className="font-medium">Google Chrome 130</p>
            <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
              Active 24h ago
            </p>
          </div>

          <Button className="text-[13px] xl:text-sm">Remove</Button>
        </span>
      </div>

      <div className="my-16">
        <p className="text-[#5F5F5F] dark:text-gray-400 text-[13px] mb-8">
          When you delete your account, you lose access to IH account services,
          and we permanently delete your personal data. You can cancel the
          deletion within 14 days
        </p>

        <span className="flex items-start gap-2 mb-6">
          <Checkbox id="confirm_delete" className="w-3 h-3" />
          <label
            htmlFor="confirm_delete"
            className="text-[#5F5F5F] dark:text-gray-400 text-[13px] leading-tight"
          >
            Confirm that I want to delete my account
          </label>
        </span>

        <span className="flex gap-4">
          <Button variant="outline" className="text-[13px] text-primary">
            Learn more
          </Button>
          <Button className="bg-red-500 hover:bg-red-600 text-[13px]">
            Delete
          </Button>
        </span>
      </div>
    </>
  );
};

export default DeleteAccount;
