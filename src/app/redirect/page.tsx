"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { setToken, setUser } from "@/store/slice/authSlice";
import apiRequest from "../../../utils/apiRequest";
import Image from "next/image";
import logo from "../../../public/logos/Logo Files-05.png";
import google_logo from "../../../public/google_icon.svg";
import { useToast } from "@/hooks/use-toast";

export default function RedirectPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { toast } = useToast();

  useEffect(() => {
    const handleRedirect = async () => {
      try {
        const type = searchParams.get("type");
        const token = searchParams.get("token");
        const expiresIn = searchParams.get("expiresIn")?.replace("$", "");
        const email = searchParams.get("email");
        const id = searchParams.get("id");
        const regularProfile = searchParams.get("regularProfile");

        if (!token || !expiresIn || !email || !id) {
          throw new Error("Missing required parameters");
        }

        if (type === "login" || type === "signup") {
          document.cookie = `Access=${token}; path=/; secure; max-age=${
            2 * 24 * 60 * 60
          }; samesite=strict`;

          const expirationInSeconds = Math.floor(Date.now() / 1000) + expiresIn;
          document.cookie = `expiresIn=${expirationInSeconds}; path=/; secure; max-age=${expiresIn}; samesite=strict`;

          dispatch(
            setToken({ token, expiresIn: parseInt(expiresIn).toString() })
          );

          dispatch(
            setUser({
              email: email,
              id: id,
              isAuthenticated: true,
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
                      firstName: response.data.profile?.firstname,
                      lastName: response.data.profile?.lastname,
                      username: response.data.profile?.username,
                      accountType: response.data.accountType,
                      verified: response.data.verified,
                      email: email,
                      id: id,
                      isAuthenticated: true,
                    })
                  );
                  router.push("/");
                } else {
                  throw new Error(response.message);
                }
              } catch (error) {
                toast({
                  title: "Error",
                  description: "Failed to fetch user data. Please try again.",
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
        console.error("Redirect error:", err);
        toast({
          title: "Error",
          description: `${err}, Try again.`,
        });
        router.push("/signin");
      }
    };

    handleRedirect();
  }, [searchParams, dispatch, router, toast]);

  return (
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
  );
}