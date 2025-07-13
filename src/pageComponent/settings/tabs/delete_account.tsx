"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import React, { useState } from "react";
import DeleteAccountDialog from "../components/DeleteAccount";

const DeleteAccount = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <>
      <div className="mb-16">
        <p className="text-[#5F5F5F] dark:text-gray-300 text-[13px] mb-8">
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
            className="text-[#5F5F5F] dark:text-gray-300 text-[13px] leading-tight"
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
