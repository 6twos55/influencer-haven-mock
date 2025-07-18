"use client";
import React, { useEffect } from "react";
import { useOnboarding } from "./OnboardingContext";
import Intro from "./Intro";
import Tooltip from "./Tooltip";
import { useDispatch } from "react-redux";
import { openProfileMenu, closeProfileMenu } from "@/store/slice/uiSlice";
import useMediaQuery from "@/hooks/use-media-query";

const OnboardingGuide = () => {
  const { step, isOnboardingActive } = useOnboarding();
  const dispatch = useDispatch();
  const isMobile = useMediaQuery("(max-width: 768px)");

  const steps = [
    {
      content: <Intro />,
      selector: null,
    },

    {
      title: "Messages",
      description: "Click here to view your messages and conversations.",
      selector: isMobile
        ? "#onboarding-messages-mobile"
        : "#onboarding-messages",
      align: "right",
    },
    {
      title: "Saved Packages",
      description: "Find all your bookmarked packages here.",
      selector: isMobile ? "#onboarding-saved-mobile" : "#onboarding-saved",
      requiresMenuOpen: isMobile,
      placement: isMobile ? "left" : undefined,
      align: isMobile ? undefined : "right",
    },
    {
      title: "Search Bar",
      description:
        "Search for influencer packages by their niches or social media categories.",
      selector: "#onboarding-search",
      position: "top",
    },
    {
      title: "Packages",
      description:
        "This is a package. Click on it to see more details and make an offer.",
      selector: ".onboarding-package-card",
    },
    {
      title: "Menu",
      description: "Access your profile, orders, and settings from here.",
      selector: isMobile ? "#onboarding-menu-mobile" : "#onboarding-menu",
      align: "right",
    },
    {
      title: "Your Profile",
      description: "View and edit your public profile.",
      selector: isMobile
        ? "#onboarding-profile-mobile"
        : "#onboarding-profile-desktop",
      requiresMenuOpen: true,
      placement: "left",
    },
    {
      title: "Orders",
      description: "Track your current and past orders.",
      selector: isMobile
        ? "#onboarding-orders-mobile"
        : "#onboarding-orders-desktop",
      requiresMenuOpen: true,
      placement: "left",
    },
    {
      title: "Bills and Payment",
      description:
        "Track your earnings, manage your funds, and view your transaction history.",
      selector: isMobile
        ? "#onboarding-payment-mobile"
        : "#onboarding-payment-desktop",
      requiresMenuOpen: true,
      placement: "left",
    },
  ];

  const currentStep = steps[step];

  useEffect(() => {
    const currentStepData = steps[step];
    if (currentStepData?.requiresMenuOpen) {
      dispatch(openProfileMenu());
    } else {
      dispatch(closeProfileMenu());
    }
  }, [step, dispatch, steps, isMobile]);

  if (!isOnboardingActive || !currentStep) {
    return null;
  }

  if (step === 0) {
    return <Intro />;
  }

  return (
    <Tooltip
      title={currentStep.title!}
      description={currentStep.description!}
      selector={currentStep.selector!}
      step={step}
      totalSteps={steps.length - 1}
      align={(currentStep as any).align}
      position={(currentStep as any).position}
      placement={(currentStep as any).placement}
    />
  );
};

export default OnboardingGuide;
