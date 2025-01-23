"use client";

import Link from "next/link";
import React, { useCallback, useEffect, useState } from "react";
import CreateFolder from "./components/CreateFolder";
import apiRequest from "../../../utils/apiRequest";
import { GetSavedFolder } from "../../../utils/type";
import Loading from "@/modules/Loading";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

const SavedFolder = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [getSavedFolder, setGetSavedFolder] = useState<GetSavedFolder[]>([]);

  const { toast } = useToast();

  const fetchSavedFolderData = useCallback(async () => {
    try {
      const response = await apiRequest("GET", "/save/folder");
      console.log("API Response:", response);
      if (response?.data?.results) {
        setGetSavedFolder(response.data.results);
      } else {
        toast({
          title: "Error",
          description: "No folders found",
        });
      }
    } catch (err) {
      console.error("Fetch Error:", err);
      toast({
        title: "Error",
        description: `Failed to fetch Folders. ${err}`,
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchSavedFolderData();
  }, [fetchSavedFolderData]);

  const dummyImage = [
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/15838266/pexels-photo-15838266/free-photo-of-camping-among-trees-with-city-behind-at-night.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/29836306/pexels-photo-29836306/free-photo-of-misty-forested-mountains-in-slovakia.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
    },
    {
      id: 3,
      image:
        "https://images.pexels.com/photos/29472456/pexels-photo-29472456/free-photo-of-jack-russell-terrier-standing-on-grass-outdoors.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load",
    },
  ];

  if (loading) return <Loading />;

  return (
    <div className="px-4 py-4 font-raleway lg:px-8 lg:py-6 xl:px-16 xl:py-6">
      <div className="flex justify-between items-center">
        <div className="lg:text-[3rem] md:text-[2rem] text-[1rem] font-medium">
          Saved Folder{" "}
          <span className="text-[#888] lg:text-[2rem] md:text-[2rem] text-[1rem]">
            ({getSavedFolder.length || 0})
          </span>
        </div>
        <CreateFolder fetchSavedFolderData={fetchSavedFolderData} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-10 mt-8 px-[1rem] lg:px-0 pl-[1.6rem] lg:pl-0 ">
        {getSavedFolder.map((folder, index) => (
          <Link
            key={index}
            href={{
              pathname: `/saved_folder/${folder._id}`,
            }}
            className="flex flex-col cursor-pointer items-start w-full gap-2 group "
          >
            <div className="relative max-w-sm w-full h-56 mx-auto">
              {dummyImage.map((item, index) => (
                <div
                  key={index}
                  className="absolute top-0 left-0 w-full h-full"
                  style={{
                    transform: `translate(${index * -8}px, ${index * +8}px)`,
                    zIndex: index + 1,
                  }}
                >
                  <Image
                    height={200}
                    width={200}
                    src={
                      item.image ||
                      "https://images.pexels.com/photos/15838266/pexels-photo-15838266/free-photo-of-camping-among-trees-with-city-behind-at-night.jpeg?auto=compress&cs=tinysrgb&w=800&lazy=load"
                    }
                    alt={"placeholder"}
                    className={`w-full transition-all duration-300 ease-in-out rounded-lg shadow-md h-full object-cover    
                      ${index === 1 ? "group-hover:-rotate-2" : ""}
                      ${index === 2 ? "group-hover:rotate-2" : ""}`}
                  />
                </div>
              ))}
            </div>

            <div className="flex items-start mt-[1rem] flex-col">
              <span className="text-[1.4rem]">{folder.folderName}</span>
              <span className="text-[14px] text-[#888]">
                ({folder.savedContent?.length} Influencer)
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SavedFolder;
