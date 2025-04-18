"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../utils/apiRequest";
import { LoaderCircle, CheckCircle } from "lucide-react";
import { ValidationErrors } from "../../../utils/type";
import { isValidInput, validateInputs } from "../../../utils/validation";

const ResetPasswordPage = () => {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;
  const { toast } = useToast();

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});

  useEffect(() => {
    if (!token) {
      toast({
        title: "Invalid Reset Link",
        description: "The password reset link is invalid or has expired.",
        variant: "destructive",
      });
      router.push("/forgot_password");
    }
  }, [token, toast, router]);

  const handleResetPassword = async () => {
    setLoading(true);
    try {
      const errors = validateInputs({ newPassword, confirmPassword });

      if (newPassword !== confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }

      const requiredFields = ["newPassword", "confirmPassword"];
      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        setLoading(false);
        return;
      }

      setError({});

      const payload = {
        token,
        newPassword: newPassword.trim(),
      };

      console.log(payload);

      const res = await apiRequest("PATCH", "/password/reset", payload);
      console.log(res);

      if (res.success) {
        setSuccess(true);
        toast({
          title: "Success",
          description: "Your password has been reset successfully.",
        });
        setTimeout(() => {
          router.push("/signin");
        }, 3000);
      } else {
        toast({
          title: "Error",
          variant: "destructive",
          description: res.message || "Failed to reset password",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        variant: "destructive",
        description: error.message || "An unexpected error occurred",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex relative items-center justify-center w-full overflow-hidden">
      <div className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-25%] left-1/2 transform -translate-x-1/2 w-[70vw] h-[35vh] rounded-b-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
        <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
        <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
      </div>

      <div className="flex w-full items-center justify-center h-[90dvh] overflow-scroll">
        <div className="flex w-full gap-4 md:w-[60%] lg:w-[35%] items-center justify-center flex-col p-3.5 md:p-0">
          {success ? (
            <div className="flex flex-col items-center text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
                Password Reset Complete
              </span>
              <span className="text-[#888] mt-2">
                Your password has been reset successfully. Redirecting to
                login...
              </span>
            </div>
          ) : (
            <>
              <div className="flex flex-col">
                <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
                  Create New Password
                </span>
                <span className="text-[#888]">
                  Please enter your new password below.
                </span>
              </div>
              <br />
              <Input
                placeholder="New Password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                error={error.newPassword}
              />
              <Input
                placeholder="Confirm New Password"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={error.confirmPassword}
              />
              <Button
                className="w-full py-[1.5rem]"
                disabled={loading}
                onClick={!loading ? handleResetPassword : undefined}
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <LoaderCircle className="animate-spin" /> Processing...
                  </div>
                ) : (
                  "Reset Password"
                )}
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
