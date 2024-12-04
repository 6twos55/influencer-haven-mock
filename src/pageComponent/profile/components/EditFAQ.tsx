import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import Input from "@/modules/Input";
import { Button } from "@/components/ui/button";

const EditFAQ = () => {
  return (
    <Dialog>
      <DialogTrigger>
        <Button variant="ghost">Create FAQ</Button>
      </DialogTrigger>
      <DialogContent className="md:h-[80vh] h-[100dvh] md:max-w-[90%] lg:max-w-[80%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Add your frequently asked question</DialogTitle>
          <DialogDescription>
            Frequently asked question are listed on your profile and makes it
            easy for brand to see some questions they might want answer for.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 overflow-y-auto">
          <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Question</div>
            <Input placeholder="e.g how long will it take you to deliver?" />
          </div>
          <div className="flex flex-1  flex-col gap-2 ">
            <div className="text-[14px] font-medium">Answer</div>
            <textarea className="rounded-lg bg-transparent outline-none w-full p-2 md:p-4 text-[16px] border border-[#BCBCBC] dark:border-[#888]" />
          </div>
        </div>
        <DialogFooter className="md:flex nd:items-end md:justify-end ">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditFAQ;
