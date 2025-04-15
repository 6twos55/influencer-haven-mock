import { Switch } from "@/components/ui/switch";
import QRCode from "react-qr-code";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { LoaderCircle } from "lucide-react";
import apiRequest from "../../../../utils/apiRequest";

const TwoFactorAuth = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [getCodeUrl, setGetCodeUrl] = useState("");
  const [isQrCodeLoading, setIsQrCodeLoading] = useState(true);
  const [is2faEnabled, setIs2faEnabled] = useState(false);

  const fetchTwoFactorAuth = async () => {
    setLoading(true);
    setIsQrCodeLoading(true);
    try {
      const response = await apiRequest("GET", "/two-factor/set");
      setIsQrCodeLoading(false);
      // setGetCodeUrl(response?.data?.code);
      if (response?.data?.code) {
        setGetCodeUrl(response?.data?.code);
      } else {
        setError("Failed to fetch QR code");
        setOpen(true);
      }
      console.log(response);
    } catch (err) {
      setError("Failed to fetch 2FA data");
    } finally {
      setLoading(false);
    }
  };

  const initializeData = async () => {
    await Promise.all([fetchTwoFactorAuth()]);
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      initializeData();
    }
    return () => {
      mounted = false;
    };
  }, []);

  const handleTwoFactorAuth = async () => {
    setLoading(true);
    try {
      const response = await apiRequest("POST", "/two-factor/verify", {
        code: code.trim(),
      });
      console.log(response);
      if (response.success) {
        setLoading(false);
        setCode("");
        setError("");
        setOpen(false);
        setIs2faEnabled(true);
      } else {
        setError(response.message);
        setLoading(false);
        setCode("");
        setOpen(true);
      }
    } catch (err) {
      setError("Failed to verify code");
      setLoading(false);
      setCode("");
      setOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Switch  />
      </DialogTrigger>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[80%] lg:max-w-[60%] max-h-[100dvh] md:max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Set up 2FA Authentication</DialogTitle>
          <DialogDescription>
            To be able to authorize transactions you need to scan this QR Code
            with your Google Authentication App and enter the verification code
            below:
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="flex justify-center items-center">
            {isQrCodeLoading ? (
              <div className="flex flex-col gap-2">
                <LoaderCircle size={100} className="animate-spin" />
                <p className="text-[16px] text-[#736E6E] dark:text-gray-400">
                  Loading QR Code...
                </p>
              </div>
            ) : getCodeUrl ? (
              <QRCode value={getCodeUrl} />
            ) : (
              <p>No QR code available</p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-[16px] text-[#736E6E] dark:text-gray-400">
              Verification Code
            </p>
            <Input
              placeholder="Enter Code"
              value={code}
              error={error}
              onChange={(e) => {
                setCode(e.target.value);
                setError("");
              }}
            />
          </div>
        </div>
        <DialogFooter>
          <div className="flex item-center gap-2">
            <Button
              variant="ghost"
              disabled={loading}
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleTwoFactorAuth}
              className="flex-1"
              disabled={loading}
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Continue"}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TwoFactorAuth;
