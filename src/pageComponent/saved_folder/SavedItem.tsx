"use client";

import React, { useCallback, useEffect, useState } from "react";
import ProductCard from "@/modules/landing/ProductCard";
import { PackageLoading } from "@/modules/Loading";
import EditFolder from "./components/EditFolder";
import DeleteFolder from "./components/DeleteFolder";
import { useParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import apiRequest from "../../../utils/apiRequest";
import { GetSavedFolderContent } from "../../../utils/type";

const SavedItem = () => {
  const params = useParams();
  const folderId = params.id;

  const [loading, setLoading] = useState<boolean>(true);
  const [folderData, setFolderData] = useState<GetSavedFolderContent | null>(
    null
  );

  const { toast } = useToast();

  const fetchSavedFolderData = useCallback(async () => {
    try {
      const response = await apiRequest("GET", `/save/folder/${folderId}`);
      setFolderData(response?.data);
      console.log(response?.data);
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to fetch Folders. ${err}`,
      });
    } finally {
      setLoading(false);
    }
  }, [folderId, toast]);

  useEffect(() => {
    fetchSavedFolderData();
  }, [fetchSavedFolderData]);

  if (loading) {
    return (
      <div className="px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6">
        <PackageLoading />
      </div>
    );
  }

  if (!folderData) {
    return <div>No folder data found</div>;
  }

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex justify-between items-center">
        <div className="lg:text-[3rem] md:text-[2rem] text-[1rem] font-medium">
          {folderData.folderName}{" "}
          <span className="text-[#888] lg:text-[2rem] md:text-[2rem] text-[1rem]">
            ({folderData.savedContent?.length || 0})
          </span>
        </div>
        <div className="flex gap-3 items-center">
          {typeof folderId === "string" && <DeleteFolder folderId={folderId} />}
          <EditFolder />
        </div>
      </div>
      <div className="grid mt-[1rem] grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {folderData.savedContent?.map((content) => (
          <ProductCard
            key={content._id}
            name={""}
            username=""
            coverImg={content.display}
            socials=""
            price={content.price}
            market=""
            description={content.description}
            stars={5}
            width="w-full"
          />
        ))}
      </div>
    </div>
  );
};

export default SavedItem;
