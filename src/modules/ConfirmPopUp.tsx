"use client";
import React, { ReactNode, useState, useRef, useEffect } from "react";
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
  const dialogContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        dialogContentRef.current?.focus();
      }, 100);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay zIndex="z-[500]" />

      <DialogTrigger className="w-full">
        <div className="w-full">
          <span className="text-[#db1a1a] flex-1 flex gap-2 items-center w-full">
            {triggerText}
          </span>
        </div>
      </DialogTrigger>

      <DialogContent
        ref={dialogContentRef}
        className="max-w-[70%] md:max-w-[30%]"
      >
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
