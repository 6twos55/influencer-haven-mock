"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slice/authSlice";
import { setToken } from "@/store/slice/userTokenSlice";
import apiRequest from "../../../../utils/apiRequest";

interface TwoFactorAuthDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  token: string;
}

const TwoFactorAuthDialog = ({
  open,
  setOpen,
  token,
}: TwoFactorAuthDialogProps) => {
  const [verificationCode, setVerificationCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ code?: string }>({});

  const { toast } = useToast();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleVerify2FA = async () => {
    try {
      if (!verificationCode || verificationCode.trim() === "") {
        setError({ code: "Verification code is required" });
        return;
      }

      setError({});
      setLoading(true);

      const payload = { code: verificationCode.trim(), token: token };
      console.log("2FA Payload:", payload);

      const response = await apiRequest(
        "POST",
        "/two-factor/gain-access",
        payload
      );

      console.log("2FA Response:", response);

      if (response && response.success) {
        let accessToken = null;
        let expiresIn = "86400";

        if (response.token && response.token.access) {
          accessToken = response.token.access;
          expiresIn = response.token.expiresIn || expiresIn;
        } else if (
          response.data &&
          response.data.token &&
          response.data.token.access
        ) {
          accessToken = response.data.token.access;
          expiresIn = response.data.token.expiresIn || expiresIn;
        }

        if (!accessToken) {
          console.log("No new token provided, using original token");
          accessToken = token;
        }

        const expirationInSeconds =
          Math.floor(Date.now() / 1000) + parseInt(expiresIn);

        console.log(
          "Setting cookies with token:",
          accessToken.substring(0, 15) + "..."
        );
        console.log("Expiration in seconds:", expirationInSeconds);

        document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${expiresIn}; samesite=strict`;
        document.cookie = `Access=${accessToken}; path=/; secure; max-age=${
          2 * 24 * 60 * 60
        }; samesite=strict`;

        dispatch(
          setToken({
            token: accessToken,
            expiresIn: expiresIn.toString(),
            isAuthenticated: true,
          })
        );

        toast({
          title: "Success",
          description:
            response.message || "Two-factor authentication successful",
        });

        await new Promise((resolve) => setTimeout(resolve, 1000));

        let userData = null;

        if (response.data && response.data.user) {
          userData = response.data.user;
        } else {
          try {
            const userDataResponse = await apiRequest("GET", "/user");
            console.log("User Data Response:", userDataResponse);

            if (userDataResponse && userDataResponse.success) {
              userData = userDataResponse.data;

              if (userDataResponse.token && userDataResponse.token.access) {
                dispatch(
                  setToken({
                    token: userDataResponse.token.access,
                    expiresIn:
                      userDataResponse.token.expiresIn || expiresIn.toString(),
                    isAuthenticated: true,
                  })
                );
              }
            } else {
              throw new Error(
                userDataResponse?.message || "Failed to fetch user data"
              );
            }
          } catch (error) {
            console.error("Error fetching user data:", error);
            toast({
              title: "Warning",
              description:
                "Authenticated successfully, but couldn't fetch user data. You may need to log in again.",
              variant: "destructive",
            });
          }
        }

        if (userData) {
          dispatch(
            setUser({
              ...userData,
              isAuthenticated: true,
            })
          );

          toast({
            title: "Login Successful",
            description:
              "You have been authenticated successfully. Redirecting...",
          });

          setVerificationCode("");
          setOpen(false);
          router.push("/");
        } else {
          setVerificationCode("");
          setOpen(false);
          router.push("/signin");
        }
      } else {
        setError({ code: response?.message || "Verification failed" });

        toast({
          title: "Error",
          description:
            response?.message || "Verification failed. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("2FA verification error:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Two-Factor Authentication</DialogTitle>
          <DialogDescription>
            Please enter the verification code on your authenticator app.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <Input
            placeholder="Verification Code"
            type="text"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            error={error.code}
            maxLength={6}
          />
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            className="flex-1"
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleVerify2FA}
            className="flex-1"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <LoaderCircle className="animate-spin" /> Verifying...
              </div>
            ) : (
              "Verify"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TwoFactorAuthDialog;
