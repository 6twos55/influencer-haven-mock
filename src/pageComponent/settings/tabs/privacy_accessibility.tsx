import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setUser } from "@/store/slice/authSlice";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";

const PrivacyAccessibility = () => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const { settings } = useSelector((state: RootState) => state.auth);
  const { vacationMode } = settings;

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

  const handleVacationModeChange = (checked: boolean) => {
    const updatedSettings = {
      ...settings,
      vacationMode: checked,
    };
    handleUpdateSettings(updatedSettings);
  };

  return (
    <>
      <span className="flex flex-col gap-1">
        <p className="font-medium">Vacation Mode</p>
        <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
          Temporarily disable your account
        </p>
      </span>

      <section className="flex flex-col gap-8 my-8 md:my-10">
        <span className="flex justify-between">
          <div className="flex flex-col gap-2 leading-none">
            <label htmlFor="vacation" className="font-medium">
              Enable vacation mode
            </label>
            <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
              When enabled, your profile will not be visible to others and you
              will not receive any notifications.
            </p>
          </div>
          <Switch
            id="vacation"
            checked={vacationMode}
            onCheckedChange={handleVacationModeChange}
          />
        </span>
      </section>
    </>
  );
};

export default PrivacyAccessibility;
