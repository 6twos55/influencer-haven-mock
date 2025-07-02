"use client";
import React, { useState, useEffect } from "react";
import OnboardingGuide from "./OnboardingGuide";
import { OnboardingProvider } from "./OnboardingContext";
import { useAppSelector } from "@/store/hooks";
import { RootState } from "@/store";

const OnboardingManager = () => {
  const [isMounted, setIsMounted] = useState(false);
  const authentication = useAppSelector(
    (state: RootState) => state.userToken
  );

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || !authentication.isAuthenticated) {
    return null;
  }

  return <OnboardingGuide />;
};

const OnboardingComponent = () => {
  return (
    <OnboardingProvider>
      <OnboardingManager />
    </OnboardingProvider>
  );
};

export default OnboardingComponent;
