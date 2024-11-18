"use client";

import React, { useState, useEffect } from "react";
import Button from "@/modules/Button";
import Input from "@/modules/Input";
import { PiUserFill, PiPlus } from "react-icons/pi";
import apiRequest from "../../../utils/apiRequest";
import Cookies from "js-cookie";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { yupSchemas } from "../../../utils/validation";
import * as Yup from "yup";

interface FormErrors {
  email?: string;
  password?: string;
  referral?: string;
  [key: string]: string | undefined;
}

const validationSchema = Yup.object().shape({
  email: yupSchemas.email,
  password: yupSchemas.password,
  referral: yupSchemas.referral,
});

const profileValidationSchema = Yup.object().shape({
  firstname: yupSchemas.firstname,
  lastname: yupSchemas.lastname,
  username: yupSchemas.username,
});

const SignUp = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referral, setReferral] = useState("");
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState("");
  const [resendOtp, setResendOtp] = useState(false);
  const [firstname, setfirstname] = useState("");
  const [lastname, setlastname] = useState("");
  const [username, setusername] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const [isSignUpFormValid, setIsSignUpFormValid] = useState(false);
  const [isProfileFormValid, setIsProfileFormValid] = useState(false);
  const [isOtpValid, setIsOtpValid] = useState(false);

  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setIsOtpValid(value.length === 6);
  }, [value]);

  useEffect(() => {
    const validateSignUpForm = async () => {
      try {
        await validationSchema.validate(
          { email, password },
          { abortEarly: false }
        );
        setIsSignUpFormValid(true);
      } catch (error) {
        setIsSignUpFormValid(false);
      }
    };
    validateSignUpForm();
  }, [email, password]);

  useEffect(() => {
    const validateProfileForm = async () => {
      try {
        await profileValidationSchema.validate(
          { firstname, lastname, username },
          { abortEarly: false }
        );
        setIsProfileFormValid(true);
      } catch (error) {
        setIsProfileFormValid(false);
      }
    };
    validateProfileForm();
  }, [firstname, lastname, username]);

  const handleSignUp = async () => {
    setLoading(true);
    const payload = { email, password };

    try {
      const res = await apiRequest("POST", "/auth/sign-up", payload);
      console.log(res);
      if (res.success === true) {
        Cookies.set("Access", res.data.token, {
          secure: true,
          expires: 2,
          sameSite: "Strict",
        });

        toast({
          title: "Success",
          description: res.message || "Sign-up successful!",
        });
        setLoading(false);
        setStep(2);
      } else {
        toast({
          title: "Error",
          description: res.message || "Sign-up failed. Please try again.",
        });
        setLoading(false);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
      });
      setLoading(false);
    }
  };

  const signUpValidateForm = async () => {
    try {
      await validationSchema.validate(
        { email, password },
        { abortEarly: false }
      );
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const validationErrors: FormErrors = {};
        error.inner.forEach((err) => {
          if (err.path) {
            validationErrors[err.path] = err.message;
          }
        });
        setErrors(validationErrors);
      }
      return false;
    }
  };

  const handleSignUpSubmit = async () => {
    const isValid = await signUpValidateForm();
    if (isValid) {
      await handleSignUp();
    }
  };

  const handleEmailVerification = async () => {
    setLoading(true);
    try {
      const payload = {
        code: Number(value),
      };

      const res = await apiRequest("POST", "/otp/verify", payload);
      console.log(res);

      if (res.success === true) {
        setLoading(false);
        setStep(3);
      } else if (res.success === false) {
        if (
          res.message === "OTP CODE NOT MATCH" ||
          res.message === "OTP Code Expired"
        ) {
          toast({
            title: "OTP",
            description: res.message,
          });
          if (res.message === "OTP Code Expired") {
            setResendOtp(true);
          }
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to verify OTP. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleProfile = async () => {
    setLoading(true);
    try {
      await profileValidationSchema.validate(
        { firstname, lastname, username },
        { abortEarly: false }
      );

      const payload = { firstname, lastname, username };
      const res = await apiRequest("PATCH", "/user", payload);
      console.log(res);

      if (res.success) {
        toast({
          title: "Success",
          description: "Profile completed successfully!",
        });
        router.push("/onboarding");
      } else {
        toast({
          title: "Error",
          description: res.message || "Failed to complete profile",
        });
      }
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const validationErrors: FormErrors = {};
        error.inner.forEach((err) => {
          if (err.path) {
            validationErrors[err.path] = err.message;
          }
        });
        setErrors(validationErrors);
      } else {
        toast({
          title: "Error",
          description: "An unexpected error occurred. Please try again.",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const ProfileValidateForm = async () => {
    try {
      await profileValidationSchema.validate(
        { firstname, lastname, username },
        { abortEarly: false }
      );
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof Yup.ValidationError) {
        const validationErrors: FormErrors = {};
        error.inner.forEach((err) => {
          if (err.path) {
            validationErrors[err.path] = err.message;
          }
        });
        setErrors(validationErrors);
      }
      return false;
    }
  };

  const handleProfileSubmit = async () => {
    const isValid = await ProfileValidateForm();
    if (isValid) {
      await handleProfile();
    }
  };

  const handleResendOtp = async () => {
    try {
      const res = await apiRequest("POST", "/otp/resend");
      console.log(res);

      if (res.success === true) {
        setResendOtp(false);
        toast({
          title: "Success",
          description: "OTP resent successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to resend OTP. Please try again.",
      });
    }
  };

  return (
    <div className="flex items-center justify-center w-full overflow-hidden">
      <div className="absolute hidden dark:flex z-0 top-[-25%] w-[70vw] h-[35vh] rounded-b-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="absolute hidden dark:flex border z-0 right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="absolute hidden dark:flex border z-0 left-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="flex w-full items-center justify-center h-[90dvh] overflow-scroll">
        {step === 1 && (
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
                error={errors.email}
              />
              <Input
                placeholder="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={errors.password}
              />
              <Input
                placeholder="Referral Code (Optional)"
                type="text"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                error={errors.referral}
              />
            </div>

            <Button
              variant="large"
              onClick={handleSignUpSubmit}
              disable={!isSignUpFormValid || loading || !email || !password}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Sign up"}
            </Button>

            <div className="relative w-full flex items-center justify-center py-4">
              <div className="border-b w-full border-[#ccc]"></div>
              <div className="absolute px-[1rem] bg-white dark:bg-[#121212] text-[14px] w-fit font-medium text-[#888]">
                OR
              </div>
            </div>
            <div className="flex border hover:bg-[#f9f0ffb2] border-[#888] cursor-pointer w-full md:w-[80%] justify-center py-3 rounded-lg">
              Sign up with Google
            </div>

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

        {step === 2 && (
          <div className="flex w-full gap-7 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
            <div className="flex-col gap-2 flex">
              <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
                Verify your email
              </span>
              <div className="text-sm text-[#5C5C5C]">
                We sent an email to{" "}
                <span className="font-semibold">{email}</span>. Check your inbox
                and enter the 6-digit code to verify your email
              </div>
            </div>
            <Input
              placeholder="6-digit code"
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <Button
              variant="large"
              onClick={handleEmailVerification}
              disable={!isOtpValid || loading || !value}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
            </Button>
            {resendOtp && (
              <span
                onClick={handleResendOtp}
                className="text-[#5C5C5C] cursor-pointer hover:underline"
              >
                I didn't receive an email
              </span>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="flex w-full gap-[2rem] md:w-[60%] lg:w-[40%] items-center justify-center flex-col p-3.5 md:p-0">
            <div className="flex-col gap-2 flex w-full">
              <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
                Fill in your account details
              </span>
              <div className="flex gap-3 items-center">
                <div className="p-5 cursor-pointer relative bg-[#C5C5C5] rounded-full w-fit">
                  <PiUserFill size={24} />
                  <div className="absolute bg-white bottom-0 right-0 p-1 border-[#C5C5C5] rounded-full w-fit border">
                    <PiPlus size={10} className="text-black " />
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
              <div className="flex gap-3 flex-col md:flex-row">
                <Input
                  placeholder="John"
                  type="text"
                  value={firstname}
                  onChange={(e) => setfirstname(e.target.value)}
                />
                <Input
                  placeholder="Doe"
                  type="text"
                  value={lastname}
                  onChange={(e) => setlastname(e.target.value)}
                />
              </div>
              <Input
                placeholder="Username"
                type="text"
                value={username}
                onChange={(e) => setusername(e.target.value)}
              />
            </div>
            <Button
              variant="large"
              onClick={handleProfileSubmit}
              disable={
                !isProfileFormValid ||
                loading ||
                !firstname ||
                !lastname ||
                !username
              }
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUp;
