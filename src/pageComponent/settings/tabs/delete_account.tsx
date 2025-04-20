"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import React, { useState } from "react";
import DeleteAccountDialog from "../components/DeleteAccount";

const DeleteAccount = () => {
  const [isChecked, setIsChecked] = useState(false);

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
          <Checkbox
            id="confirm_delete"
            className="w-3 h-3"
            checked={isChecked}
            onCheckedChange={(checked) => setIsChecked(checked as boolean)}
          />
          <label
            htmlFor="confirm_delete"
            className="text-[#5F5F5F] dark:text-gray-400 text-[13px] leading-tight"
          >
            Confirm that I want to delete my account
          </label>
        </span>

        <DeleteAccountDialog disabled={!isChecked} />
      </div>
    </>
  );
};

export default DeleteAccount;
