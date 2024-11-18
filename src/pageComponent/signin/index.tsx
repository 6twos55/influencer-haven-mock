"use client";

import React, { useState, useEffect } from "react";
import apiRequest from "../../../utils/apiRequest";
import Button from "@/modules/Button";
import Input from "@/modules/Input";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { toast } = useToast();
  const router = useRouter();

  const handleSigninSubmit = async () => {
    if (!email) {
      toast({ description: "Please enter your email." });
      return;
    }
    if (!password) {
      toast({ description: "Please enter your password" });
      return;
    }

    const payload = { email, password };
    console.log("Payload:", payload);

    setLoading(true);
    try {
      const response = await apiRequest("POST", "/auth/sign-in", payload);
      console.log(response);

      if (response.success) {
        toast({ description: "Sign-up successful!" });
        console.log(response);
      } else {
        toast({
          description: response.message || "Sign-up failed. Please try again.",
        });
        console.log(response.message);
      }
    } catch (error) {
      toast({
        description: "An unexpected error occurred. Please try again.",
      });
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex items-center justify-center w-full overflow-hidden">
      <div className="absolute hidden dark:flex z-0 top-[-25%] w-[70vw] h-[35vh] rounded-b-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="absolute hidden dark:flex border z-0 right-[-10%] bottom-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="absolute hidden dark:flex border z-0 left-[-10%] w-[25vw] h-[35vh] rounded-[100%] opacity-[0.5] bg-primary blur-3xl "></div>
      <div className="flex w-full items-center justify-center h-[90dvh] overflow-scroll">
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
            />
            <Input
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            variant="large"
            disable={loading}
            onClick={handleSigninSubmit}
          >
            {loading ? <LoaderCircle className="animate-spin" /> : "Sign up"}
          </Button>
          <div className="flex items-end w-full justify-end">
            <Button variant="clear">Forgot Password?</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
