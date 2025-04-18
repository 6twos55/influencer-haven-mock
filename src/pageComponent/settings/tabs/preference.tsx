import { Checkbox } from "@/components/ui/checkbox";
import React from "react";

const Preference = () => {
  return (
    <>
      <span className="flex flex-col gap-1">
        <p className="font-medium">Notifications</p>
        <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
          Manage your notifications
        </p>
      </span>

      <section className="flex flex-col gap-8 my-8 md:my-10">
        <span className="flex gap-2.5">
          <Checkbox id="email" className="w-3.5 h-3.5" />
          <div className="flex flex-col gap-2 leading-none">
            <label htmlFor="email" className="font-medium">
              Email notifications
            </label>
            <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
              Enable to receive notifications when you add a new email to your
              account
            </p>
          </div>
        </span>

        <span className="flex gap-2.5">
          <Checkbox id="login" className="w-3.5 h-3.5" />
          <div className="flex flex-col gap-2 leading-none">
            <label htmlFor="login" className="font-medium">
              Login notifications
            </label>
            <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
              Enable to receive notifications when you log in with a new device
            </p>
          </div>
        </span>

        <span className="flex gap-2.5">
          <Checkbox id="account" className="w-3.5 h-3.5" />
          <div className="flex flex-col gap-2 leading-none">
            <label htmlFor="account" className="font-medium">
              Account notifications
            </label>
            <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
              Enable to receive notifications for account actions
            </p>
          </div>
        </span>

        <span className="flex gap-2.5">
          <Checkbox id="activity" className="w-3.5 h-3.5" />
          <div className="flex flex-col gap-2 leading-none">
            <label htmlFor="activity" className="font-medium">
              Activity notifications
            </label>
            <p className="text-[12px] text-[#736E6E] dark:text-gray-400">
              Enable notifications for activities based on posts or other info
            </p>
          </div>
        </span>
      </section>
    </>
  );
};

export default Preference;
