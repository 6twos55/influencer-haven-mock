"use client";

import Input from "@/modules/Input";
import React, { useState } from "react";
import { ValidationErrors } from "../../../utils/type";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../utils/apiRequest";
import { LoaderCircle } from "lucide-react";
import { isValidInput, validateInputs } from "../../../utils/validation";
import CheckEmailDialog from "./check_email_dialog";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();
  const [error, setError] = useState<ValidationErrors>({});

  const handleForgetPassword = async () => {
    setLoading(true);

    try {
      const errors = validateInputs({ email });
      const requiredFields = ["email"];
      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        return;
      }

      setError({});
      const payload = { email: email.trim() };

      const res = await apiRequest("POST", "/password/forgot", payload);

      if (res.success) {
        toast({
          title: "Check your email",
          description: res.message,
        });
        setDialogOpen(true);
      } else {
        toast({
          title: "Error",
          variant: "destructive",
          description: res.message,
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        variant: "destructive",
        description: error.message,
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
          <div className="flex flex-col">
            <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
              Reset Password
            </span>
            <span className="text-[#888]">
              Enter your email address so we can send you a link to reset your
              password.
            </span>
          </div>

          <br />

          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error.email}
          />

          <Button
            className="w-full py-[1.5rem]"
            disabled={loading}
            onClick={!loading ? handleForgetPassword : undefined}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <LoaderCircle className="animate-spin" /> loading...
              </div>
            ) : (
              "Send Reset Link"
            )}
          </Button>
        </div>
      </div>

      <CheckEmailDialog
        open={dialogOpen}
        setOpen={setDialogOpen}
        userEmail={email}
      />
    </div>
  );
};

export default ForgotPasswordPage;
