"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import Cookies from "js-cookie";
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

        if (!token || !expiresIn || !email || !id) {
          throw new Error("Missing required parameters");
        }

        if (type === "login" || type === "signup") {
          dispatch(
            setToken({ token, expiresIn: parseInt(expiresIn).toString() })
          );
          dispatch(setUser({ email, id }));

          Cookies.set("Access", token, {
            expires: parseInt(expiresIn) / 86400,
            secure: true,
            sameSite: "strict",
          });

          const res = await apiRequest("GET", "/user");

          if (res.success) {
            dispatch(setUser(res.data));
            console.log(res.data);
            router.push("/home");
          } else {
            throw new Error(res.message || "Failed to fetch user data");
          }
        } else {
          throw new Error("Invalid redirect type");
        }
      } catch (err) {
        toast({
          title: "Error",
          description: "An error occurred during authentication. Try again",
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
