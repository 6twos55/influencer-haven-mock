import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import React from "react";
import Link from "next/link";
interface UnAuthenticatedDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const UnAuthenticatedDialog = ({
  open,
  onOpenChange,
}: UnAuthenticatedDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="md:h-[40vh] h-[50dvh] md:max-w-[40%] lg:max-w-[40%] max-h-[50dvh] md:max-h-[40vh] p-0">
        <DialogHeader className="hidden">
          <DialogTitle></DialogTitle>
        </DialogHeader>
        <div className="p-6 items-center justify-center w-full flex flex-col gap-5">
          <div className="flex flex-col gap-2 text-center">
            <h3 className="text-xl font-semibold">You are not authenticated</h3>
            <p className="text-[#888]">
              You need to login or create an account to access this feature
            </p>
          </div>
          <div className="flex gap-3 flex-col w-full">
            <Button asChild>
              <Link href="/signup">Create an account</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/signin">Login</Link>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default UnAuthenticatedDialog;
