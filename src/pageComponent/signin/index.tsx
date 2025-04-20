"use client";

import React, { useState } from "react";
import apiRequest from "../../../utils/apiRequest";
import { Button } from "@/components/ui/button";
import Input from "@/modules/Input";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { ValidationErrors } from "../../../utils/type";
import { isValidInput, validateInputs } from "../../../utils/validation";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slice/authSlice";
import { getUrl } from "../../../utils/geturl";
import Image from "next/image";
import google_logo from "../../../public/google_icon.svg";
import { setToken } from "@/store/slice/userTokenSlice";
import Link from "next/link";
import TwoFactorAuthDialog from "./components/TwoFactorAuthDialog";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [googleLoading, setGoogleLoading] = useState(false);

  const [show2FADialog, setShow2FADialog] = useState(false);
  const [twoFactorToken, setTwoFactorToken] = useState("");

  const { toast } = useToast();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleSigninSubmit = () => {
    try {
      const errors = validateInputs({ email, password });
      const requiredFields = ["email", "password"];
      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }

      setError({});
      const payload = { email: email.trim(), password: password.trim() };
      setLoading(true);

      apiRequest("POST", "/auth/sign-in", payload)
        .then(async (response) => {
          if (response.require === "2FA") {
            setLoading(false);
            setTwoFactorToken(response.token.access);
            setShow2FADialog(true);
            return;
          }

          if (response.success) {
            console.log("this is token", response.token.access);
            document.cookie = `Access=${
              response.token.access
            }; path=/; secure; max-age=${2 * 24 * 60 * 60}; samesite=strict`;

            const userData = await apiRequest("GET", "/user");

            if (userData.success) {
              if (!userData.data.verified) {
                setLoading(false);
                toast({
                  title: "Verify Email",
                  description: "Please verify your email to continue.",
                  variant: "destructive",
                });
                router.push("/signup?verify=verifyEmail");
              } else if (!userData.data.isProfileComplete.regularProfile) {
                setLoading(false);
                router.push("/signup?isRegularProfile=regularProfile");
                toast({
                  title: "Setup your profile",
                  description: "Please setup your profile to continue.",
                  variant: "destructive",
                });
              } else if (userData.data.accountType === "") {
                setLoading(false);
                const expirationInSeconds =
                  Math.floor(Date.now() / 1000) + response.token.expiresIn;
                document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${response.token.expiresIn}; samesite=strict`;

                router.push("/onboarding?isAccountType=accountType");
                toast({
                  title: "Setup your account type",
                  description: "Please setup your account type to continue.",
                  variant: "destructive",
                });
              } else if (
                userData.data.accountType === "influencing" &&
                !userData.data.isProfileComplete.influencerSet &&
                userData.data.socialMedia.twitter === false &&
                userData.data.socialMedia.instagram === false &&
                userData.data.socialMedia.youtube === false &&
                userData.data.socialMedia.tiktok === false
              ) {
                setLoading(false);
                const expirationInSeconds =
                  Math.floor(Date.now() / 1000) + response.token.expiresIn;
                document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${response.token.expiresIn}; samesite=strict`;

                router.push("/onboarding?isSocialSelected=socialSelected");
                toast({
                  title: "Select social media",
                  description: "Please select at least one social media.",
                  variant: "destructive",
                });
              } else {
                dispatch(setUser({ ...userData.data, isAuthenticated: true }));
                dispatch(
                  setToken({
                    token: response.token?.access,
                    expiresIn: response.token?.expiresIn,
                    isAuthenticated: true,
                  })
                );
                const expirationInSeconds =
                  Math.floor(Date.now() / 1000) + response.token.expiresIn;
                document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${response.token.expiresIn}; samesite=strict`;

                toast({
                  title: "Success",
                  description: "Sign-in successful! Redirecting...",
                });
                setLoading(false);
                router.push("/");
              }
            } else {
              setLoading(false);
              toast({
                title: "Error",
                description: response.message,
                variant: "destructive",
              });
            }
          } else {
            setLoading(false);
            toast({
              title: "Error",
              description:
                response.message || "Sign-in failed. Please try again.",
              variant: "destructive",
            });
          }
        })
        .catch((error) => {
          setLoading(false);
          toast({
            title: "Error",
            description: "An unexpected error occurred. Please try again.",
            variant: "destructive",
          });
        });
    } catch (error) {
      setLoading(false);
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }
  };

  const signInWithGoogle = () => {
    setGoogleLoading(true);
    const url = getUrl();
    window.location.href = `${url}/googleOauth/google`;
  };

  return (
    <>
      <div className="flex relative items-center justify-center w-full overflow-hidden">
        <div className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
          <div className="absolute top-[-25%] left-1/2 transform -translate-x-1/2 w-[70vw] h-[35vh] rounded-b-[100%] bg-primary/50 blur-3xl"></div>
          <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] bg-primary/50 blur-3xl"></div>
          <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] bg-primary/50 blur-3xl"></div>
        </div>

        <div className="flex w-full items-center justify-center h-[90dvh] overflow-scroll ">
          <div className="flex w-full gap-4 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              Welcome, Login to continue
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
            </div>

            <Button
              className="w-full py-[1.5rem]"
              disabled={loading || googleLoading}
              onClick={!loading ? handleSigninSubmit : undefined}
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <LoaderCircle className="animate-spin" /> Redirecting...
                </div>
              ) : (
                "Login"
              )}
            </Button>
            <div className="flex items-end w-full justify-end">
              <Button asChild variant="link">
                <Link href="/forgot_password">Forgot Password?</Link>
              </Button>
            </div>

            <div className="relative w-full flex items-center justify-center py-4">
              <div className="border-b w-full border-[#ccc]"></div>
              <div className="absolute px-[1rem] bg-white dark:bg-[#121212] text-[14px] w-fit font-medium text-[#888]">
                OR
              </div>
            </div>
            <Button
              onClick={signInWithGoogle}
              disabled={googleLoading}
              variant="outline"
              className="py-5 hover:bg-[#e6c0ff4a] border-[#888] cursor-pointer w-full md:w-[80%] rounded-lg flex gap-2 items-center"
            >
              <div className="flex items-center gap-2">
                <Image
                  src={google_logo}
                  height={100}
                  width={1000}
                  className="w-10 object-cover"
                  alt="google"
                />
                {googleLoading ? (
                  <>
                    <LoaderCircle className="animate-spin" /> Redirecting...
                  </>
                ) : (
                  <>Continue with Google</>
                )}
              </div>
            </Button>
          </div>
        </div>
      </div>

      <TwoFactorAuthDialog
        open={show2FADialog}
        setOpen={setShow2FADialog}
        token={twoFactorToken}
      />
    </>
  );
};

export default SignIn;
