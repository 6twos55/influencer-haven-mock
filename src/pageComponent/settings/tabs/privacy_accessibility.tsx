import React from "react";
import { Switch } from "@/components/ui/switch";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { setUser } from "@/store/slice/authSlice";

const PrivacyAccessibility = () => {
  const dispatch = useDispatch();
  const { settings } = useSelector((state: RootState) => state.auth);
  const { vacationMode } = settings;

  const handleVacationModeChange = (checked: boolean) => {
    dispatch(
      setUser({
        settings: {
          ...settings,
          vacationMode: checked,
        },
      })
    );
  };

  return (
    <>
      <span className="flex justify-between gap-2">
        <span className="flex flex-col gap-1">
          <p className="font-medium">Vacation Mode</p>
          <p className="text-[12px] text-[#736E6E] dark:text-gray-300">
            Take a break, work can wait - time to unwind!
          </p>
        </span>

        <Switch
          checked={vacationMode}
          onCheckedChange={handleVacationModeChange}
        />
      </span>
    </>
  );
};

export default PrivacyAccessibility;
