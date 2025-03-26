"use client";
import { useEffect } from "react";
import { RootState } from "@/store";
import { useSelector } from "react-redux";
import { useGlobalState } from "@/modules/GlobalState";

export default function NewLayout({ children }: { children: React.ReactNode }) {
  const authentication = useSelector((state: RootState) => state.userToken);

  const {fetchSaveFolder, fetchUserData} = useGlobalState();

  const initializeData: () => Promise<void> = async () => {
    await Promise.all([fetchUserData(), fetchSaveFolder()]);
  };

  useEffect(() => {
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

  return <div>{children}</div>;
}
