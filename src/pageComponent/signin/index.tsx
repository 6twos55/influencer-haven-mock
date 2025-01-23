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

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});

  const { toast } = useToast();
  const router = useRouter();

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
        .then((response) => {
          if (response.success) {
            document.cookie = `Access=${
              response.token
            }; path=/; secure; max-age=${2 * 24 * 60 * 60}; samesite=strict`;
            document.cookie = `_id=${response.id}; path=/; secure; max-age=${
              2 * 24 * 60 * 60
            }; samesite=strict`;

            toast({ title: "Success", description: "Sign-in successful!" });
            router.push("/home");
          } else {
            toast({
              title: "Error",
              description:
                response.message || "Sign-in failed. Please try again.",
            });
          }
        })
        .catch((error) => {
          console.error("Sign-in error:", error);
          toast({
            title: "Error",
            description: "An unexpected error occurred. Please try again.",
          });
        })
        .finally(() => {
          setLoading(false);
        });
    } catch (error) {
      console.error("Unexpected error:", error);
      setLoading(false);
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
      });
    }
  };
  return (
    <div className="flex relative items-center justify-center w-full overflow-hidden">
      <div className="fixed pointer-events-none inset-0 z-0 overflow-hidden">
        <div className="absolute top-[-25%] left-1/2 transform -translate-x-1/2 w-[70vw] h-[35vh] rounded-b-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
        <div className="absolute border right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
        <div className="absolute border left-[-10%] top-1/2 w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl"></div>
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
            disabled={loading}
            onClick={handleSigninSubmit}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Sign in"}
          </Button>
          <div className="flex items-end w-full justify-end">
            <Button variant="ghost">Forgot Password?</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
