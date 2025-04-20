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
import { useAppDispatch } from "@/store/hooks";
import Cookies from "js-cookie";
import { clearState } from "@/store/slice/authSlice";
import { clearToken } from "@/store/slice/userTokenSlice";
import { clearFolders } from "@/store/slice/folderSlice";

const DeleteAccountDialog = ({ disabled }: { disabled: boolean }) => {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleDelete = async () => {
    try {
      const response = await apiRequest("DELETE", "/user");

      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        });
        setOpen(true);
        Object.keys(Cookies.get()).forEach((cookieName) => {
          Cookies.remove(cookieName);
        });
        dispatch(clearState());
        dispatch(clearToken());
        dispatch(clearFolders());
        router.replace("/");
      } else {
        toast({
          title: "Error",
          description: response.message,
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
      <DialogTrigger disabled={disabled} asChild>
        <Button variant="destructive">Delete Account</Button>
      </DialogTrigger>

      <DialogContent className="max-w-[70%] md:max-w-[30%]">
        <DialogHeader>
          <DialogTitle className="text-[#db1a1a]">Delete All</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          <div className="flex items-center gap-2">
            <FiTrash className="text-[#db1a1a] text-lg" />
            <span className="text-[#5F5F5F] dark:text-gray-400 text-[13px]">
              Are you sure you want to delete your account? This action cannot
              be undone.
            </span>
          </div>
        </DialogDescription>
        <DialogFooter className="md:flex md:items-end md:justify-end">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={handleDelete} variant={"destructive"}>
              Confirm
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteAccountDialog;
