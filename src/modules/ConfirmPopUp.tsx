"use client";
import React, { ReactNode, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogOverlay,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ConfirmPopUpProps {
  triggerText: string | ReactNode;
  confirmText?: string;
  cancelText?: string;
  title?: string;
  description?: string;
  handleConfirm: () => void;
  onCancel?: () => void;
  loading?: boolean;
}

const ConfirmPopUp = ({
  triggerText,
  confirmText = "Confirm",
  cancelText = "Cancel",
  title = "Confirm Action",
  description = "Are you sure? This action cannot be undone.",
  handleConfirm,
  loading = false,
  onCancel,
}: ConfirmPopUpProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay zIndex="z-[500]" />

      <DialogTrigger>
        <Button variant={"ghost"}>
          <span className="text-[#db1a1a]">{triggerText}</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[70%] md:max-w-[30%]">
        <DialogHeader>
          <DialogTitle className="text-[#db1a1a]">{title}</DialogTitle>
        </DialogHeader>
        <DialogDescription>{description}</DialogDescription>
        <DialogFooter className="md:flex md:items-end md:justify-end">
          <DialogClose asChild>
            <Button variant="ghost" onClick={onCancel} disabled={loading}>
              {cancelText}
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button
              variant={"destructive"}
              onClick={handleConfirm}
              disabled={loading}
            >
              {confirmText}
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmPopUp;
