import { Checkbox } from "@/components/ui/checkbox";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setUser } from "@/store/slice/authSlice";

const Preference = () => {
  const dispatch = useDispatch();
  const { settings } = useSelector((state: RootState) => state.auth);
  const { notification } = settings;

  const handleNotificationChange = (
    notificationType: keyof typeof notification,
    checked: boolean
  ) => {
    dispatch(
      setUser({
        settings: {
          ...settings,
          notification: {
            ...notification,
            [notificationType]: checked,
          },
        },
      })
    );
  };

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
          <Checkbox
            id="email"
            className="w-3.5 h-3.5"
            checked={notification.emailNotification}
            onCheckedChange={(checked: boolean) =>
              handleNotificationChange("emailNotification", checked)
            }
          />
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
          <Checkbox
            id="login"
            className="w-3.5 h-3.5"
            checked={notification.loginNotification}
            onCheckedChange={(checked: boolean) =>
              handleNotificationChange("loginNotification", checked)
            }
          />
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
          <Checkbox
            id="account"
            className="w-3.5 h-3.5"
            checked={notification.accountNotification}
            onCheckedChange={(checked: boolean) =>
              handleNotificationChange("accountNotification", checked)
            }
          />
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
          <Checkbox
            id="activity"
            className="w-3.5 h-3.5"
            checked={notification.activityNotification}
            onCheckedChange={(checked: boolean) =>
              handleNotificationChange("activityNotification", checked)
            }
          />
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
