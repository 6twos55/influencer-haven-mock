"use client";

import React from "react";
import Image from "next/image";
import { PiFile } from "react-icons/pi";

interface Attachment {
  type: "image" | "video" | "document";
  url: string;
  name?: string;
}

interface AttachmentGridProps {
  attachments: Attachment[];
  onAttachmentClick: (index: number) => void;
}

const AttachmentGrid: React.FC<AttachmentGridProps> = ({
  attachments,
  onAttachmentClick,
}) => {
  const visibleAttachments = attachments.slice(0, 4);
  const remainingCount = attachments.length - 4;

  const renderAttachment = (attachment: Attachment, index: number) => {
    const isLastVisible = index === 3 && remainingCount > 0;

    return (
      <div
        key={index}
        className="relative aspect-square w-full h-full cursor-pointer"
        onClick={() => onAttachmentClick(index)}
      >
        {attachment.type === "image" && (
          <Image
            src={attachment.url}
            alt={attachment.name || "Image"}
            width={200}
            height={200}
            className="object-cover rounded-md w-full h-full"
          />
        )}
        {attachment.type === "video" && (
          <video
            src={attachment.url}
            className="w-full h-full object-cover rounded-md"
          />
        )}
        {attachment.type === "document" && (
          <div className="flex flex-col items-center justify-center w-full h-full bg-gray-100 dark:bg-gray-700 rounded-md p-2">
            <PiFile className="h-8 w-8" />
            <span className="text-xs text-center truncate">
              {attachment.name}
            </span>
          </div>
        )}
        {isLastVisible && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-md">
            <span className="text-white text-2xl font-bold">
              +{remainingCount}
            </span>
          </div>
        )}
      </div>
    );
  };

  if (attachments.length === 1) {
    return (
      <div className="w-full max-w-xs">
        {renderAttachment(attachments[0], 0)}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2 w-full max-w-xs">
      {visibleAttachments.map(renderAttachment)}
    </div>
  );
};

export default AttachmentGrid;