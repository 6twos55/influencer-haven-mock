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
} from "@/components/ui/dialog";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";
import { FiEdit } from "react-icons/fi";

const EditFolder = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        <FiEdit /> <span className="hidden lg:flex">Edit</span>
      </Button>

      <Dialog
        open={open}
        onOpenChange={() => {
          setOpen(false);
        }}
      >
        <DialogTrigger></DialogTrigger>
        <DialogContent className="md:h-[50vh] h-[100dvh] md:max-w-[90%] lg:max-w-[50%] max-h-[100dvh] md:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Edit Folder</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="flex flex-1 flex-col gap-2">
              <div className="text-[14px] font-medium">Folder name</div>
              <Input placeholder="Edit name" />
            </div>
          </div>
          <DialogFooter>
            <div className="flex item-center gap-2">
              <DialogClose className="flex-1" asChild>
                <Button variant="ghost">Cancel</Button>
              </DialogClose>
              <DialogClose className="flex-1" asChild>
                <Button>Save</Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default EditFolder;
