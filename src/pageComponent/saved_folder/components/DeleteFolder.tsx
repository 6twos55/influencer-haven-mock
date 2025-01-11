"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FiTrash } from "react-icons/fi";

const DeleteFolder = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        <Button variant={"ghost"} className="bg-[#f9f9f9] lg:bg-transparent">
          <div className="text-[#db1a1a] flex items-center gap-2">
            <FiTrash /> <span className="hidden lg:flex">Delete</span>
          </div>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[70%] md:max-w-[30%]">
        <DialogHeader>
          <DialogTitle className="text-[#db1a1a]">Delete</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          Are you sure you want to delete?
        </DialogDescription>
        <DialogFooter className="md:flex md:items-end md:justify-end">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant={"destructive"}>Confirm</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteFolder;
