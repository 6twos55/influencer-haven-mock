import React from "react";
import { PiArrowLeft } from "react-icons/pi";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface InfluencerProps {
  goBack: () => void;
  onComplete: () => void;
}

const FindInfluencer = ({ goBack, onComplete }: InfluencerProps) => {
  const router = useRouter();

  const completeFindInfluencer = () => {
    onComplete();
    router.replace("/");
  };
  
  return (
    <div>
      <div className="flex items-center gap-2">
        <div
          onClick={goBack}
          className="bg-[#D9D9D9] dark:bg-[#363636ac] w-fit rounded-full cursor-pointer px-4 py-2"
        >
          <PiArrowLeft />
        </div>
        <h2 className="text-2xl font-bold">Find Influencer</h2>
      </div>

      <p className="my-4">
        Use our search feature to find influencers that match your brand's
        values and audience.
      </p>

      <Button
        onClick={completeFindInfluencer}
        className="flex items-center gap-2 px-4 py-2"
      >
        <Image src="/verified.svg" alt="Success" width={20} height={20} />
        Complete Onboarding
      </Button>
    </div>
  );
};

export default FindInfluencer;
