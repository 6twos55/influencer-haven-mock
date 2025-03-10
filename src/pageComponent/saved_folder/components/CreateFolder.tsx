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
import { FiPlus } from "react-icons/fi";
import { LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../../utils/apiRequest";
import { isValidInput, validateInputs } from "../../../../utils/validation";
import { ValidationErrors } from "../../../../utils/type";
import { setFolders } from "@/store/slice/folderSlice";
import { useAppDispatch } from "@/store/hooks";

const CreateFolder = () => {
  const dispatch = useAppDispatch();

  const [folderName, setFolderName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ValidationErrors>({});
  const [open, setOpen] = useState(false);

  const { toast } = useToast();

  const handleCreateSavedFolder = async () => {
    try {
      const errors = validateInputs({ folderName });
      const requiredFields = ["folderName"];

      if (!isValidInput(errors, requiredFields)) {
        setError(errors);
        setOpen(true);
        return;
      }
      setError({});
      const payload = { folderName: folderName.trim() };
      setLoading(true);

      const response = await apiRequest("POST", "/save/folder", payload);

      if (response.success) {
        try {
          await apiRequest("GET", "/save/folder");
        } catch (err) {
          toast({
            title: "Error",
            description: `${err}`,
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
        toast({
          title: "Success",
          description: "Saved Folder created successfully!",
        });

        apiRequest("GET", "/save/folder").then((res) => {
          if (res.success) {
            dispatch(setFolders(res.data.results));
          }
        });
        setOpen(false);
        setFolderName("");
      } else {
        setOpen(true);
        toast({
          title: "Error",
          description:
            response.message ||
            "Saved Folder creation failed. Please try again.",
            variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: `An unexpected error occurred. Please try again. ${error}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
        className="flex items-center gap-2"
      >
        <FiPlus /> <span className="hidden lg:flex">Create</span>
      </Button>

      <Dialog
        open={open}
        onOpenChange={() => {
          setOpen(false);
          setFolderName("");
          setError({});
        }}
      >
        <DialogContent className="md:h-[50vh] h-[100dvh] md:max-w-[50%] max-h-[100dvh] md:max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Create a Folder</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 overflow-y-auto">
            <div className="flex flex-1 flex-col gap-2">
              <div className="text-[14px] font-medium">Folder name</div>
              <Input
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                placeholder="Folder name"
                error={error.folderName}
              />
            </div>
          </div>
          <DialogFooter>
            <div className="flex item-center gap-2">
              <DialogClose asChild className="flex-1">
                <Button variant="ghost" disabled={loading}>
                  Cancel
                </Button>
              </DialogClose>
              <DialogClose asChild className="flex-1">
                <Button onClick={handleCreateSavedFolder} disabled={loading}>
                  {loading ? (
                    <LoaderCircle className="animate-spin" />
                  ) : (
                    "Create"
                  )}
                </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreateFolder;
