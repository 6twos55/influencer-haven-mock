"use client";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";
import { useDispatch } from "react-redux";
import { closeProfileMenu } from "@/store/slice/uiSlice";

interface OnboardingContextType {
  step: number;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  closeOnboarding: () => void;
  isOnboardingActive: boolean;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

export const OnboardingProvider = ({ children }: { children: ReactNode }) => {
  const [step, setStep] = useState(0);
  const [isOnboardingActive, setIsOnboardingActive] = useState(true);
  const dispatch = useDispatch();

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);
  const goToStep = (step: number) => setStep(step);
  const closeOnboarding = () => {
    dispatch(closeProfileMenu()); // Always ensure menu is closed on exit
    setIsOnboardingActive(false);
    setStep(0); // Reset for next time
  };

  return (
    <OnboardingContext.Provider
      value={{
        step,
        nextStep,
        prevStep,
        goToStep,
        closeOnboarding,
        isOnboardingActive,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboarding = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within an OnboardingProvider");
  }
  return context;
};
