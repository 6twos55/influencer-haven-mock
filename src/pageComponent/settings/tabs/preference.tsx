import { Checkbox } from "@/components/ui/checkbox";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setUser } from "@/store/slice/authSlice";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";

const Preference = () => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { settings } = useSelector((state: RootState) => state.auth);
  const { notification } = settings;

  const handleUpdateSettings = async (updatedSettings: any) => {
    const originalSettings = settings;
    dispatch(setUser({ settings: updatedSettings }));

    try {
      const { isTwoFactorAuth, ...payload } = updatedSettings;
      const response = await apiRequest("PATCH", "/user/settings", payload);
      if (!response.success) {
        dispatch(setUser({ settings: originalSettings }));
        toast({
          title: "Error",
          description: "Failed to update settings.",
          variant: "destructive",
        });
      } else {
        toast({
          description: "Settings updated.",
        });
      }
    } catch (error) {
      dispatch(setUser({ settings: originalSettings }));
      toast({
        title: "Error",
        description: "An error occurred while updating settings.",
        variant: "destructive",
      });
    }
  };

  const handleNotificationChange = (
    notificationType: keyof typeof notification,
    checked: boolean
  ) => {
    const updatedSettings = {
      ...settings,
      notification: {
        ...notification,
        [notificationType]: checked,
      },
    };
    handleUpdateSettings(updatedSettings);
  };

  return (
    <>
      <span className="flex flex-col gap-1">
        <p className="font-medium">Notifications</p>
        <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
            <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
            <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
            <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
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
            <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
              Enable notifications for activities based on posts or other info
            </p>
          </div>
        </span>
      </section>
    </>
  );
};

export default Preference;
