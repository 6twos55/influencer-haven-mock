"use client";

import React, { useEffect, useState } from "react";
import { PiInfo, PiArrowRight } from "react-icons/pi";
import confetti from "canvas-confetti";
import Influencer from "./components/Influencer";
import FindInfluencer from "./components/FindInfluencer";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../utils/apiRequest";
import { LoaderCircle } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";

const Onboarding = () => {
  const searchParams = useSearchParams();
  const router = useRouter()

  const [selectedComponent, setSelectedComponent] = useState<
    "influencing" | "searching" | null
  >(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("selectedComponent");
      return saved as "influencing" | "searching" | null;
    }
    return null;
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const setAccountType = searchParams.get("isAccountType");

    if (setAccountType === "accountType") {
      handleOnboardingComplete();
    }
  }, [searchParams]);

  useEffect(() => {
    const setSocialSelected = searchParams.get("isSocialSelected");

    if (setSocialSelected === "socialSelected") {
      setSelectedComponent("influencing");
      if (typeof window !== "undefined") {
        localStorage.setItem("selectedComponent", "influencing");
      }
    }
  }, [searchParams]);

  const handleSelect = async (component: "influencing" | "searching") => {
    setSelectedComponent(component);
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedComponent", component);
    }
    const payload = { useCase: component };
    await submitUseCase(payload);
  };

  const handleOnboardingComplete = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("selectedComponent");
      localStorage.removeItem("influencerStep");
    }
  };

  const { toast } = useToast();

  const handleConfetti = () => {
    const end = Date.now() + 3 * 1000;
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];
    const frame = () => {
      if (Date.now() > end) return;
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      });
      requestAnimationFrame(frame);
    };
    frame();
  };

  const submitUseCase = async (payload: {
    useCase: "influencing" | "searching";
  }) => {
    setLoading(true);
    try {
      const response = await apiRequest("PATCH", "/setup", payload);
      if (response.success) {
        toast({ description: "Use case selected" });

        // Fetch updated user data after use case selection
        const userDataResponse = await apiRequest("GET", "/user");
        if (userDataResponse.success && payload.useCase === "influencing") {
          const userData = userDataResponse.data;
          const hasSocialMedia =
            userData.socialMedia.instagram ||
            userData.socialMedia.tiktok ||
            userData.socialMedia.twitter ||
            userData.socialMedia.youtube;

          if (!userData.isProfileComplete.influencerSet && !hasSocialMedia) {
            // Redirect to influencer onboarding if it's their first time as an influencer
            router.replace("/onboarding?influencerOnboarding=true");
          }
        }

      } else {
        toast({
          description: response.message || "Failed to set up use case.",
        });
      }
    } catch (error) {
      toast({
        description:
          "Error occurred while selecting use case. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = async () => {
    setSelectedComponent(null);
    await apiRequest("PATCH", "/setup", { useCase: "" });
    toast({
      description: "Use case removed",
    });
    if (typeof window !== "undefined") {
      localStorage.removeItem("selectedComponent");
    }
  };

  useEffect(() => {
    handleConfetti();
  }, []);

  return (
    <div className="flex relative items-center justify-center w-full">
      <div className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-25%] left-1/2 transform -translate-x-1/2 w-[70vw] h-[35vh] rounded-b-[100%] bg-primary/50 blur-3xl"></div>
        <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] bg-primary/50 blur-3xl"></div>
        <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] bg-primary/50 blur-3xl"></div>
      </div>
      <div className="flex z-[3] w-full items-center justify-center h-[90dvh]">
        {selectedComponent === null && (
          <div className="flex w-full gap-[2rem] md:w-[65%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
            <div className="flex-col md:gap-2 flex">
              <span className="font-bold text-xl md:text-3xl md:w-[90%] lg:text-4xl font-raleway">
                Your account has been created! 🎉
              </span>
              <div className="font-bold md:text-xl">
                - How do you want to use Influencer Haven?
              </div>
            </div>

            <div className="flex items-center justify-center w-full flex-col gap-3 md:flex-row">
              <div
                onClick={() => handleSelect("searching")}
                className="dark:bg-[#13141e] bg-[#F9F9F9] overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center"
              >
                <div className="font-bold w-[80%] md:text-xl items-center text-center flex justify-center flex-1">
                  {loading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "I want to find an influencer"
                  )}
                </div>
                <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                  <PiArrowRight color="white" />
                </div>
              </div>

              <div
                onClick={() => handleSelect("influencing")}
                className="dark:bg-[#13141e] bg-[#F9F9F9] overflow-hidden relative group transition duration-3000 ease-in-out cursor-pointer border-b-2 border-primary flex-col flex-1 lg:h-[25vh] md:h-[15vh] min-h-[8rem] md:py-0 w-full rounded-xl items-center flex justify-center"
              >
                <div className="font-bold md:text-xl items-center flex text-center justify-center flex-1">
                  {loading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "I'm an Influencer"
                  )}
                </div>
                <div className="flex mb-1 items-center gap-1 text-sm text-[#5C5C5C]">
                  <PiInfo />
                  Minimum followers: 1,000
                </div>
                <div className="bg-primary group-hover:translate-x-0 translate-x-8 transition absolute top-0 right-0 p-2 rounded-bl-2xl">
                  <PiArrowRight color="white" />
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedComponent === "influencing" && (
          <Influencer
            goBack={handleGoBack}
            onComplete={handleOnboardingComplete}
          />
        )}
        {selectedComponent === "searching" && (
          <FindInfluencer
            goBack={handleGoBack}
            onComplete={handleOnboardingComplete}
          />
        )}
      </div>
    </div>
  );
};

export default Onboarding;
