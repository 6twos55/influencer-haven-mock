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

      const payload = { code: verificationCode.trim(), token };

      const response = await apiRequest(
        "POST",
        "/two-factor/gain-access",
        payload
      );

      toast({ title: "Success", description: response.message });

      if (response.success) {
        const userData = await apiRequest("GET", "/user");

        if (userData.success) {
          dispatch(setUser({ ...userData.data, isAuthenticated: true }));
          dispatch(
            setToken({
              token: userData.token?.access,
              expiresIn: userData.token?.expiresIn,
              isAuthenticated: true,
            })
          );

          const expirationInSeconds =
            Math.floor(Date.now() / 1000) + userData.token.expiresIn;
          document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${userData.token.expiresIn}; samesite=strict`;

          document.cookie = `Access=${
            userData.token.access
          }; path=/; secure; max-age=${2 * 24 * 60 * 60}; samesite=strict`;

          toast({
            title: "Success",
            description: `${response.message}, Redirecting...`,
          });

          setError({ code: "" });
          setOpen(false);
          setVerificationCode("");
          router.push("/");
        } else {
          toast({
            title: "Error",
            description: "Failed to load user data.",
            variant: "destructive",
          });
        }
      } else {
        setVerificationCode("");
        setError({ code: response.message });

        toast({
          title: "Error",
          description:
            response.message || "Verification failed. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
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
