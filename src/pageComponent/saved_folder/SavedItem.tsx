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
import { PiFolderPlus } from "react-icons/pi";
import { Button } from "@/components/ui/button";
import EmptyState from "@/modules/EmptyState";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { removeContentFromFolder } from "@/store/slice/folderSlice";

const SavedItem = () => {
  const params = useParams();
  const folderId = params.id;
  const dispatch = useDispatch();

  const [loading, setLoading] = useState<boolean>(true);
  const [folderData, setFolderData] = useState<GetSavedFolderContent>(
    {} as GetSavedFolderContent
  );

  const { toast } = useToast();

  const fetchSavedFolderData = useCallback(async () => {
    try {
      const response = await apiRequest("GET", `/save/folder/${folderId}`);
      setFolderData(response?.data);
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to fetch folders. ${err}`,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [folderId, toast]);

  useEffect(() => {
    fetchSavedFolderData();
  }, [fetchSavedFolderData]);

  const handleRemoveContent = async (contentId: string) => {
    const payload = { contentPackageId: contentId };

    try {
      const response = await apiRequest(
        "DELETE",
        `/save/folder/delete-content/${folderId}`,
        payload
      );

      if (response.success) {
        setFolderData((prev) => ({
          ...prev,
          savedContent:
            prev.savedContent?.filter((content) => content._id !== contentId) ||
            [],
        }));

        if (typeof folderId === "string") {
          dispatch(
            removeContentFromFolder({
              folderId,
              contentId,
            })
          );
        }

        toast({
          title: "Success",
          description: response.message,
        });
      } else {
        toast({
          title: "Error",
          description: response.message,
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to remove content. ${err}`,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="px-4 py-4 lg:px-8 lg:py-6 xl:px-16 xl:py-6">
        <PackageLoading />
      </div>
    );
  }

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex justify-between items-center">
        <div className="lg:text-[3rem] md:text-[2rem] text-[1rem] font-medium">
          {folderData.folderName || ""}{" "}
          <span className="text-[#888] lg:text-[2rem] md:text-[2rem] text-[1rem]">
            ({folderData.savedContent?.length || 0})
          </span>
        </div>
        <div className="flex gap-3 items-center">
          {typeof folderId === "string" && <DeleteFolder folderId={folderId} />}
          <EditFolder />
        </div>
      </div>

      {folderData.savedContent?.length === 0 ? (
        <>
          <EmptyState
            icon={<PiFolderPlus size={30} />}
            header="No Saved Content Found"
            paragraph="Browse, discover, and save content/packages."
            button={
              <Button asChild>
                <Link href="/discover">Discover</Link>
              </Button>
            }
          />
        </>
      ) : (
        <div className="grid mt-[1rem] grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {folderData.savedContent?.map((content, index) => (
            <ProductCard
              key={index}
              id={content._id}
              createdById={content.createdBy?._id || ""}
              avatar={content.createdBy?.avatar || ""}
              name={`${content.createdBy?.profile?.firstname} ${content.createdBy?.profile?.lastname}`}
              username={content.createdBy?.profile?.username || "Anonymous"}
              coverImg={content.display}
              socials={
                content.service && content.service.length > 0
                  ? content.service[0].platform
                  : "No Platform"
              }
              price={content.price}
              market={
                content.service && content.service.length > 0
                  ? content.service[0].category
                  : "No Title"
              }
              description={content.description}
              width="w-full"
              removeContent={() => handleRemoveContent(content._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedItem;
