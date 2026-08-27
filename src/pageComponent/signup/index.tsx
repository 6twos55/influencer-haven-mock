"use client";

import React, { useState, useEffect, ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import Input from "@/modules/Input";
import apiRequest from "../../../utils/apiRequest";
import Cookies from "js-cookie";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { isValidInput, validateInputs } from "../../../utils/validation";
import { ValidationErrors } from "../../../utils/type";
import Image from "next/image";
import { PiPencilSimple } from "react-icons/pi";
import { getUrl } from "../../../utils/geturl";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slice/authSlice";
import google_logo from "../../../public/google_icon.svg";
import { setToken } from "@/store/slice/userTokenSlice";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface ReferralCodeChangeEvent {
  target: {
    value: string;
  };
}

interface ReferralCodeFormatter {
  (value: string): string;
}

const SignUp = () => {
  const searchParams = useSearchParams();

  const localstorageFunction = () => {
    const savedStep =
      typeof window !== "undefined" ? localStorage.getItem("signupStep") : null;
    return savedStep ? Number(savedStep) : 1;
  };
  const [currentStep, setCurrentStep] = useState<number>(
    localstorageFunction()
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referral, setReferral] = useState("");
  const [isReferralFromUrl, setIsReferralFromUrl] = useState(false);
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [username, setusername] = useState("");
  const [isOtpValid, setIsOtpValid] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [timer, setTimer] = useState(0);
  const [isResending, setIsResending] = useState(false);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [avatarUpload, setAvatarUpload] = useState("");
  const dispatch = useAppDispatch();

  const userToken = useSelector((state: RootState) => state.userToken);

  const verify = searchParams.get("verify");

  useEffect(() => {
    const type = searchParams.get("type");

    if (type === "regularProfile" || type === "setName") {
      setCurrentStep(3);
      console.log(type);
    }
    
    if (verify === "verifyEmail") {
      setCurrentStep(2);
    }
  }, [searchParams, verify]);

  useEffect(() => {
    const referralCode = searchParams.get("referralCode");
    if (referralCode) {
      setReferral(referralCode);
      setIsReferralFromUrl(true);
    }
  }, [searchParams]);

  const { toast } = useToast();
  const router = useRouter();
  const steps = ["Email and Password", "OTP Verification", "Profile"];
  useEffect(() => {
    setIsOtpValid(value.length === 6);
  }, [value]);

  useEffect(() => {
    if (currentStep > 0 && currentStep <= steps.length) {
      if (typeof window !== "undefined") {
        localStorage.setItem("signupStep", String(currentStep));
      }
    }
  }, [currentStep, steps.length]);

  const signInWithGoogle = () => {
    toast({
      title: "Demo Mode",
      description: "Google Sign up is disabled in portfolio preview mode.",
    });
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const formatReferralCode: ReferralCodeFormatter = (value) => {
    const cleaned = value.replace(/[^A-Z0-9]/gi, "");

    const limited = cleaned.slice(0, 11);

    if (limited.length > 3) {
      return `${limited.slice(0, 3)}-${limited.slice(3)}`;
    }

    return limited;
  };

  const handleReferralCodeChange = (e: ReferralCodeChangeEvent): void => {
    const formatted = formatReferralCode(e.target.value.toUpperCase());
    setReferral(formatted);
  };

  const handleSignUpSubmit = async () => {
    toast({
      title: "Demo Mode",
      description: "Sign up is disabled in portfolio preview mode.",
    });
  };

  const handleEmailVerification = async () => {
    toast({
      title: "Demo Mode",
      description: "Email verification is disabled in portfolio preview mode.",
    });
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [timer]);

  const handleResendOtp = async () => {
    toast({
      title: "Demo Mode",
      description: "OTP Resend is disabled in portfolio preview mode.",
    });
  };

  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    toast({
      title: "Demo Mode",
      description: "Image upload is disabled in portfolio preview mode.",
    });
  };

  const handleProfileSubmit = async () => {
    toast({
      title: "Demo Mode",
      description: "Profile setup is disabled in portfolio preview mode.",
    });
  };7

  return (
    <div className="flex relative items-center justify-center overflow-hidden">
      <div className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-25%] left-1/2 transform -translate-x-1/2 w-[70vw] h-[35vh] rounded-b-[100%] bg-primary/50 blur-3xl"></div>
        <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] bg-primary/50 blur-3xl"></div>
        <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] bg-primary/50 blur-3xl"></div>
      </div>
      <div className="flex w-full items-center justify-center min-h-[90dvh]">
        {currentStep === 1 && (
          <div className="flex w-full gap-4 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              Create Your Profile
            </span>

            <div className="flex flex-col gap-3 w-full">
              <Input
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error.email}
              />
              <Input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={error.password}
              />
              <Input
                placeholder="Referral Code (Optional)"
                type="text"
                value={referral}
                onChange={handleReferralCodeChange}
                disabled={isReferralFromUrl}
              />
            </div>

            <Button
              className="w-full py-[1.5rem]"
              onClick={handleSignUpSubmit}
              disabled={loading}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Sign up"}
            </Button>

            <div className="relative w-full flex items-center justify-center py-4">
              <div className="border-b w-full border-[#ccc]"></div>
              <div className="absolute px-[1rem] bg-white dark:bg-[#121212] text-[14px] w-fit font-medium text-[#888]">
                OR
              </div>
            </div>
            <Button
              onClick={signInWithGoogle}
              variant="outline"
              className="py-5 hover:bg-[#e6c0ff4a] border-[#888] cursor-pointer w-full md:w-[80%] rounded-lg flex gap-2 items-center"
            >
              <Image
                src={google_logo}
                height={100}
                width={100}
                className="w-10 object-cover"
                alt="google"
              />
              Continue with Google
            </Button>

            <span className="text-[12px] text-[#5C5C5C]">
              By signing up, you agree to our{" "}
              <span className="text-primary cursor-pointer underline">
                Terms
              </span>{" "}
              and{" "}
              <span className="text-primary cursor-pointer underline">
                Privacy Policy
              </span>
              .
            </span>
          </div>
        )}

        {currentStep === 2 && (
          <div className="flex w-full gap-7 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
            <div className="flex-col gap-2 flex">
              <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
                Verify your email
              </span>

              {verify === "verifyEmail" ? (
                <>
                  <div className="text-sm text-[#5C5C5C]">
                    {`Click the "Resend OTP" and Check your inbox and enter the
                    6-digit code to verify your email`}
                  </div>
                </>
              ) : (
                <>
                  <div className="text-sm text-[#5C5C5C]">
                    We sent an email to{" "}
                    <span className="font-semibold text-[#757575]">
                      {email}
                    </span>
                    . Check your inbox and enter the 6-digit code to verify your
                    email
                  </div>
                </>
              )}
            </div>

            <Input
              placeholder="6-digit code"
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              error={error.otpInput}
            />
            <Button
              className="w-full py-[1.5rem]"
              onClick={handleEmailVerification}
              disabled={!isOtpValid || loading || !value}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
            </Button>
            <span className="text-[#5C5C5C]">
              {timer > 0 ? (
                <p>Resend OTP in {timer} seconds</p>
              ) : (
                <Button
                  onClick={handleResendOtp}
                  disabled={isResending}
                  variant="link"
                >
                  {isResending ? "Resending..." : "Resend OTP"}
                </Button>
              )}
            </span>
          </div>
        )}

        {currentStep === 3 && (
          <div className="flex w-full gap-[2rem] md:w-[60%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
            <div className="flex-col gap-2 flex w-full">
              <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
                Fill in your account details
              </span>
              <div className="flex gap-3 items-center">
                <div className="relative w-fit">
                  {avatarLoading ? (
                    <div className="h-[5rem] w-[5rem] rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                      <LoaderCircle className="animate-spin" />
                    </div>
                  ) : (
                    <Image
                      src={avatar || "/Profile_avatar_placeholder.png"}
                      height={1000}
                      width={1000}
                      className="h-[5rem] w-[5rem] object-cover rounded-full border-4 border-white dark:border-[#13141E]"
                      alt="Profile"
                    />
                  )}

                  <div className="p-2 shadow-lg dark:border dark:border-[#cccccc25] cursor-pointer rounded-full bg-[#D9D9D9] dark:bg-[#13141E] absolute right-0 top-0 w-fit">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/gif,image/webp,image/jpg"
                      className="hidden"
                      id="avatarUpload"
                      onChange={handleImageChange}
                    />
                    <label htmlFor="avatarUpload" className="cursor-pointer">
                      <PiPencilSimple />
                    </label>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="font-medium">
                    {firstname ? firstname : "John"}{" "}
                    {lastname ? lastname : "Doe"}
                  </span>
                  <span className="text-[#5C5C5C]">
                    @{username ? username : "username"}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 w-full">
              <div className="flex gap-3 flex-col w-full md:flex-row">
                <Input
                  placeholder="John"
                  type="text"
                  value={firstname}
                  onChange={(e) => setfirstname(e.target.value)}
                  error={error.firstname}
                />
                <Input
                  placeholder="Doe"
                  type="text"
                  value={lastname}
                  onChange={(e) => setlastname(e.target.value)}
                  error={error.lastname}
                />
              </div>
              <Input
                placeholder="Username"
                type="text"
                value={username}
                onChange={(e) => {
                  const inputValue = e.target.value;
                  if (!inputValue.startsWith("@")) {
                    setusername(inputValue);
                  } else {
                    setusername(inputValue.slice(1));
                  }
                }}
                error={error.username}
              />
            </div>
            <Button
              className="w-full py-[1.5rem]"
              onClick={handleProfileSubmit}
              disabled={loading || avatarLoading}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <LoaderCircle className="animate-spin" /> Redirecting...
                </div>
              ) : (
                "Continue"
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUp;
