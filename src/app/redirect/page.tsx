"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/slice/authSlice";
import apiRequest from "../../../utils/apiRequest";
import Image from "next/image";
import logo from "../../../public/logos/Logo Files-05.png";
import google_logo from "../../../public/google_icon.svg";
import { useToast } from "@/hooks/use-toast";
import { setToken } from "@/store/slice/userTokenSlice";
import TwoFactorAuthDialog from "@/pageComponent/signin/components/TwoFactorAuthDialog";

export default function RedirectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { toast } = useToast();
  const [show2FADialog, setShow2FADialog] = useState(false);
  const [authToken, setAuthToken] = useState("");

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        const type = searchParams.get("type");
        const token = searchParams.get("token");
        const expiresIn = searchParams.get("expiresIn")?.replace("$", "");
        const email = searchParams.get("email");
        const id = searchParams.get("id");
        const regularProfile = searchParams.get("regularProfile");
        const twoFaRequired = searchParams.get("twoFaRequired") === "true";

        if (!token || !expiresIn || !email || !id) {
          throw new Error("Missing required parameters");
        }

        if (twoFaRequired) {
          setAuthToken(token);
          setShow2FADialog(true);
          return;
        }

        if (type === "login" || type === "signup") {
          document.cookie = `Access=${token}; path=/; secure; max-age=${
            2 * 24 * 60 * 60
          }; samesite=strict`;

          const expirationInSeconds =
            Math.floor(Date.now() / 1000) + parseInt(expiresIn);
          document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${expiresIn}; samesite=strict`;

          dispatch(
            setToken({
              token,
              expiresIn: expiresIn,
              isAuthenticated: true,
            })
          );

          dispatch(
            setUser({
              email: email,
              id: id,
            })
          );

          if (type === "login") {
            if (regularProfile === "false") {
              router.push("/signup?type=setName");
            } else if (regularProfile === "true") {
              try {
                const response = await apiRequest("GET", "/user");

                if (response.success) {
                  dispatch(
                    setUser({
                      ...response.data,
                      email: email,
                      id: id,
                      isAuthenticated: true,
                    })
                  );

                  toast({
                    title: "Success",
                    description: "Successfully logged in!",
                  });

                  router.push("/");
                } else {
                  throw new Error(response.message);
                }
              } catch (error) {
                toast({
                  title: "Error",
                  description: "Failed to fetch user data. Please try again.",
                  variant: "destructive",
                });
              }
            }
          } else if (type === "signup") {
            router.push("/signup?type=setName");
          }
        } else {
          throw new Error("Invalid redirect type");
        }
      } catch (err) {
        toast({
          title: "Error",
          description: `${err}, Try again.`,
          variant: "destructive",
        });
        router.push("/signin");
      }
    };

    handleRedirect();
  }, [searchParams, dispatch, router, toast]);

  const handle2FADialogClose = (success: boolean) => {
    setShow2FADialog(false);
    if (!success) {
      router.push("/signin");
    }
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-background">
        <Loader2 className="w-16 h-16 text-primary animate-spin" />
        <div className="flex items-center gap-3 ">
          <div className="border-[#888] border rounded-full">
            <Image
              src={logo}
              height={1000}
              width={1000}
              className="w-[3rem] p-3 object-cover"
              alt={"logo"}
              priority
            />
          </div>

          <p className="text-lg text-muted-foreground">Redirecting...</p>
          <div className="border-[#888] border rounded-full">
            <Image
              src={google_logo}
              height={1000}
              width={1000}
              className="w-[3rem] p-3 object-cover"
              alt={"google_logo"}
              priority
            />
          </div>
        </div>
      </div>

      {/* 2FA Dialog */}
      {show2FADialog && (
        <TwoFactorAuthDialog
          open={show2FADialog}
          setOpen={(open) => {
            if (!open) handle2FADialogClose(false);
          }}
          token={authToken}
        />
      )}
    </>
  );
}
