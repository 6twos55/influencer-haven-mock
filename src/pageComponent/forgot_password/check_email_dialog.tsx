import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface CheckEmailDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  userEmail: string;
}

const CheckEmailDialog = ({
  open,
  setOpen,
  userEmail,
}: CheckEmailDialogProps) => {
  
  const handleOpenEmail = () => {
    const domain = userEmail.split("@")[1].toLowerCase();

    if (domain.includes("gmail")) {
      window.open("https://mail.google.com", "_blank");
    } else if (domain.includes("outlook") || domain.includes("hotmail")) {
      window.open("https://outlook.live.com", "_blank");
    } else if (domain.includes("yahoo")) {
      window.open("https://mail.yahoo.com", "_blank");
    } else {
      setOpen(false);
    }

    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="md:max-w-[50%] lg:max-w-[40%] max-h-[80vh]">
        <DialogHeader>
          <DialogTitle></DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <div className="flex flex-col  gap-2 items-center justify-center">
          <Image
            width={1000}
            height={1000}
            alt=""
            className="h-[20rem] w-[20rem] object-contain"
            src="/check_email.svg"
          />
          <span className="font-bold text-xl md:text-3xl lg:text-4xl font-raleway">
            Check Your Email
          </span>
          <span className="text-[#888] text-center ">
            {`We've sent a password reset link to ${userEmail}. Please check your inbox and follow the instructions to reset your password.`}
          </span>
          <Button variant="default" onClick={handleOpenEmail} className="">
            Open Email App
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CheckEmailDialog;
