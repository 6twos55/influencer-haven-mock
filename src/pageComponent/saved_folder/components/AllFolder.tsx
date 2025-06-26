import React, { useState, useEffect, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { IoBookmark, IoBookmarkOutline } from "react-icons/io5";
import { Button } from "@/components/ui/button";
import { Radio } from "antd";
import CreateFolder from "./CreateFolder";
import apiRequest from "../../../../utils/apiRequest";
import { GetSavedFolder } from "../../../../utils/type";
import { useToast } from "@/hooks/use-toast";
import { LoaderCircle } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface AllFolderProps {
  packageId: string;
}
interface FolderContent {
  packageId: string;
}

interface Folder {
  contents?: FolderContent[];
}

const AllFolder = ({ packageId }: AllFolderProps) => {
  const folderData = useSelector((state: RootState) => state.folder);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedFolderId, setSelectedFolderId] = useState<string>("");
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { toast } = useToast();

  const handleSaveContent = async () => {
    if (!selectedFolderId) {
      toast({
        title: "Error",
        description: "Please select a folder first",
        variant: "destructive",
      });
      return;
    }

    setIsSaving(true);

    try {
      await apiRequest(
        "PATCH",
        `/save/folder/save-content/${selectedFolderId}`,
        {
          contentPackageId: packageId,
        }
      );

      setIsSaved(true);
      toast({
        title: "Success",
        description: "Content saved to folder successfully",
      });
      setOpen(false);
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to save content to folder. ${err}`,
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

 const fetchSavedFolderData = useCallback(async () => {
     try {
       const response = await apiRequest("GET", "/save/folder");
       if (response?.data?.results) {
         console.log(response.data.results);
       }
     } catch (err) {
       toast({
         title: "Error",
         description: `${err}`,
         variant: "destructive",
       });
     } finally {
       setLoading(false);
     }
   }, [toast]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger>
        {isSaved ? (
          <IoBookmark className="text-lg sm:text-xl md:text-[23px] text-black" />
        ) : (
          <IoBookmarkOutline className="text-lg sm:text-xl md:text-[23px] text-black" />
        )}
      </DialogTrigger>
      <DialogContent className="md:h-[50vh] h-[100dvh] md:max-w-[50%] lg:max-w-[50%] max-h-[100dvh] md:max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-center justify-between mt-8">
            <DialogTitle>Saved Folder</DialogTitle>
            <CreateFolder onclose={fetchSavedFolderData}  />
          </div>
        </DialogHeader>
        <div className="overflow-y-auto space-y-4">
          {loading ? (
            <div className="flex justify-center items-center h-32">
              <LoaderCircle className="animate-spin" />
            </div>
          ) : (
            <>
              {folderData && folderData.folders.length > 0 ? (
                <>
                  {folderData.folders.map((folder) => (
                    <div className="flex gap-2" key={folder._id}>
                      <Radio
                        checked={selectedFolderId === folder._id}
                        onChange={() => setSelectedFolderId(folder._id)}
                      />
                      <label className="cursor-pointer">
                        {folder.folderName}
                      </label>
                    </div>
                  ))}
                </>
              ) : (
                <>
                  <div className="flex justify-center items-center h-32">
                    <p className="text-gray-500">
                      No folders available. Create one!
                    </p>
                  </div>
                </>
              )}
            </>
          )}
        </div>
        <DialogFooter>
          <div className="flex item-center gap-2">
            <DialogClose asChild className="flex-1">
              <Button disabled={isSaving} variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <Button
              onClick={handleSaveContent}
              disabled={isSaving}
              className="flex-1"
            >
              {isSaving ? (
                <div className="flex items-center gap-2">
                  <LoaderCircle className="animate-spin" />
                  Saving...
                </div>
              ) : (
                "Save"
              )}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AllFolder;
