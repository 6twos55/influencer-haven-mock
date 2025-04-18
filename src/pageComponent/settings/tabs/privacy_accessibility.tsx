import React from "react";
import { Switch } from "@/components/ui/switch";

const PrivacyAccessibility = () => {
  return (
    <>
      <span className="flex justify-between gap-2">
        <span className="flex flex-col gap-1">
          <p className="font-medium">Vacation Mode</p>
          <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
            Take a break, work can wait - time to unwind!
          </p>
        </span>

        <Switch />
      </span>
    </>
  );
};

export default PrivacyAccessibility;
