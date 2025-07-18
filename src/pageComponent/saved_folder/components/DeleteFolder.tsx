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
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { FiTrash } from "react-icons/fi";
import apiRequest from "../../../../utils/apiRequest";
import { useRouter } from "next/navigation";


const DeleteFolder = ({ folderId }: { folderId: string  }) => {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleDelete = async () => {
    try {
      const response = await apiRequest("DELETE", `/save/folder/${folderId}`);

      if (response.success) {
        toast({
          title: "Success",
          description: "Folder deleted successfully!",
        });
        setOpen(true);
        router.replace("/saved_folder");
      } else {
        toast({
          title: "Error",
          description: "Failed to delete Folder.",
          variant: "destructive",
        });
        setOpen(false);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred while deleting Folder.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={"ghost"} className="bg-[#f9f9f9] dark:bg-[#313131ae] lg:bg-transparent">
          <div className="text-[#db1a1a] flex items-center gap-2">
            <FiTrash /> <span className="hidden lg:flex">Delete All</span>
          </div>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-[70%] md:max-w-[30%]">
        <DialogHeader>
          <DialogTitle className="text-[#db1a1a]">Delete All</DialogTitle>
        </DialogHeader>
        <DialogDescription>Are you sure you want to delete all content on this folder?</DialogDescription>
        <DialogFooter className="md:flex md:items-end md:justify-end">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={handleDelete} variant={"destructive"}>Confirm</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteFolder;
