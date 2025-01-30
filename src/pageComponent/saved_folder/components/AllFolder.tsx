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
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [getSavedFolder, setGetSavedFolder] = useState<GetSavedFolder[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<string>("");
  const [isSaved, setIsSaved] = useState(false);

  const { toast } = useToast();

  const fetchSavedFolderData = useCallback(async () => {
    try {
      const response = await apiRequest("GET", "/save/folder");

      console.log(response);
      setGetSavedFolder(response?.data?.results);

      const isPackageSaved: boolean = response?.data?.results.some(
        (folder: Folder) =>
          folder.contents?.some(
            (content: FolderContent) => content.packageId === packageId
          )
      );
      setIsSaved(isPackageSaved);
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to fetch Folders. ${err}`,
      });
    } finally {
      setLoading(false);
    }
  }, [packageId, toast]);

  const handleSaveContent = async () => {
    if (!selectedFolderId) {
      toast({
        title: "Error",
        description: "Please select a folder first",
      });
      return;
    }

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
      });
    }
  };

  useEffect(() => {
    fetchSavedFolderData();
  }, [fetchSavedFolderData]);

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
            <CreateFolder fetchSavedFolderData={fetchSavedFolderData} />
          </div>
        </DialogHeader>
        <div className="overflow-y-auto space-y-4">
          {getSavedFolder && getSavedFolder.length > 0 ? (
            <>
              {getSavedFolder.map((folder) => (
                <div className="flex gap-2" key={folder._id}>
                  <Radio
                    checked={selectedFolderId === folder._id}
                    onChange={() => setSelectedFolderId(folder._id)}
                  />
                  <label className="cursor-pointer">{folder.folderName}</label>
                </div>
              ))}
            </>
          ) : (
            <></>
          )}
        </div>
        <DialogFooter className="md:flex md:items-end md:justify-end">
          <DialogClose asChild>
            <Button variant="ghost">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSaveContent}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AllFolder;
