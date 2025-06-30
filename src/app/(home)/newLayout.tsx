"use client";
import { useEffect, useState } from "react";
import { RootState } from "@/store";
import { useSelector } from "react-redux";
import { useGlobalState } from "@/modules/GlobalState";
import OnboardingComponent from "@/components/onboarding";

export default function NewLayout({ children }: { children: React.ReactNode }) {
  const authentication = useSelector((state: RootState) => state.userToken);
  const [showOnboarding, setShowOnboarding] = useState(false);

  const {fetchSaveFolder, fetchUserData} = useGlobalState();

  const initializeData: () => Promise<void> = async () => {
    await Promise.all([fetchUserData(), fetchSaveFolder()]);
  };

  useEffect(() => {
    const hasOnboarded = localStorage.getItem("hasOnboarded");
    if (!hasOnboarded) {
      setShowOnboarding(true);
      localStorage.setItem("hasOnboarded", "true");
    }

    if (authentication.isAuthenticated === true) {
      let mounted = true;
      if (mounted) {
        initializeData();
      }
      return () => {
        mounted = false;
      };
    }
  }, [authentication, initializeData]);

  return (
    <div>
      {showOnboarding && <OnboardingComponent />}
      {children}
    </div>
  );
}
