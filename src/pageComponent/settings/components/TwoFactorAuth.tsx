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
import { PiCopy, PiCheck, PiInfo } from "react-icons/pi";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";
import { RootState } from "@/store/index";
import { useSelector, useDispatch } from "react-redux";
import { setUser } from "@/store/slice/authSlice";

const TwoFactorAuth = () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const [getCodeUrl, setGetCodeUrl] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [isQrCodeLoading, setIsQrCodeLoading] = useState(true);
  const [is2FASet, setIs2FASet] = useState(false);
  const [isSecretCopied, setIsSecretCopied] = useState(false);
  const { toast } = useToast();

  const userData = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const fetchTwoFactorAuth = async () => {
    setLoading(true);
    setIsQrCodeLoading(true);
    try {
      const response = await apiRequest("GET", "/two-factor/set");
      setIsQrCodeLoading(false);
      if (response?.message === "2FA already set") {
        setIs2FASet(true);
        dispatch(
          setUser({
            settings: {
              ...userData.settings,
              isTwoFactorAuth: {
                is2FAEnabled: true,
              },
            },
          })
        );
        return;
      }
      if (response?.data?.code) {
        setGetCodeUrl(response?.data?.code);

        const secretMatch = response?.data?.code.match(/secret=([A-Z0-9]+)/);
        if (secretMatch && secretMatch[1]) {
          setSecretKey(secretMatch[1]);
        }
      }
      setError(response.message);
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
      if (response.success) {
        dispatch(
          setUser({
            settings: {
              ...userData.settings,
              isTwoFactorAuth: {
                is2FAEnabled: true,
              },
            },
          })
        );

        toast({
          title: "Success",
          description:
            "Two-factor authentication has been enabled successfully.",
        });
        setLoading(false);
        setCode("");
        setError("");
        setOpen(false);
        setIs2FASet(true);
      } else {
        setError(response.message);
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

  const handleSwitchClick = (e: React.MouseEvent) => {
    if (is2FASet) {
      e.preventDefault();
      toast({
        title: "2FA Already Set",
        description:
          "Two-factor authentication is already enabled for your account.",
      });
    }
  };

  const handleSecretCopy = (text: string) => {
    if (!text) {
      toast({
        description: "No secret key to copy!",
      });
      return;
    }

    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast({
          description: "Secret key copied to clipboard",
        });
        setIsSecretCopied(true);
        setTimeout(() => {
          setIsSecretCopied(false);
        }, 2000);
      })
      .catch(() => {
        toast({
          description: "Failed to copy secret key",
          variant: "destructive",
        });
      });
  };

  const openAuthApp = (url: string) => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = url;
    } else {
      toast({
        title: "Desktop Detected",
        description:
          "Please scan the QR code with your Google Authenticator app or copy the secret key below.",
        duration: 5000,
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild onClick={handleSwitchClick}>
        <Switch
          checked={userData.settings.isTwoFactorAuth.is2FAEnabled || is2FASet}
          disabled={is2FASet}
        />
      </DialogTrigger>
      <DialogContent className="md:h-[90vh] h-[100dvh] md:max-w-[70%] lg:max-w-[50%] max-h-[100dvh] md:max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>Set up 2FA Authentication</DialogTitle>
          <DialogDescription>
            To be able to authorize transactions you need to scan this QR Code
            with your Google Authentication App and enter the verification code
            below:
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="flex flex-col gap-4 items-center justify-center">
            {isQrCodeLoading ? (
              <div className="flex flex-col gap-2 items-center">
                <LoaderCircle size={100} className="animate-spin" />
                <p className="text-[16px] text-[#736E6E] dark:text-gray-400">
                  Loading QR Code...
                </p>
              </div>
            ) : getCodeUrl ? (
              <>
                <QRCode value={getCodeUrl} />
                <Button
                  variant="outline"
                  onClick={() => openAuthApp(getCodeUrl)}
                  className="mt-2"
                >
                  Open in Google Authenticator
                </Button>
              </>
            ) : (
              <p>No QR code available</p>
            )}
          </div>

          {secretKey && (
            <div className="flex flex-col mt-4">
              <span className="font-medium text-[#5C5C5C] dark:text-gray-300">
                Setup Key
              </span>
              <div className="flex items-center w-full gap-1 justify-between">
                <span className="font-semibold w-[90%] break-all">
                  {secretKey.length > 25
                    ? `${secretKey.slice(0, 12)}...${secretKey.slice(-12)}`
                    : secretKey}
                </span>
                <div
                  onClick={() => handleSecretCopy(secretKey)}
                  className="cursor-pointer p-2 bg-[#f5f5f5] dark:bg-[#363636ac] rounded-lg hover:bg-[#e5e5e5] dark:hover:bg-[#444444]"
                >
                  {isSecretCopied ? <PiCheck /> : <PiCopy />}
                </div>
              </div>
              <div className="flex items-start border gap-2 border-[#888] rounded-md p-2 mt-2">
                <PiInfo size={20} />
                <p className="text-xs   text-[#736E6E] dark:text-gray-400">
                  {`If you can't scan the QR code, you can manually enter this
                  setup key in your authenticator app.`}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2 mt-4">
            <p className="text-[16px] text-[#736E6E] dark:text-gray-400">
              Verification Code
            </p>
            <Input
              placeholder="Enter Code"
              type="number"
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
              disabled={loading || !code.trim()}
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
