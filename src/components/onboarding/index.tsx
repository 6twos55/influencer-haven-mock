"use client";
import React, { useState, useEffect } from "react";
import OnboardingGuide from "./OnboardingGuide";
import { OnboardingProvider, useOnboarding } from "./OnboardingContext";

const OnboardingManager = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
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
