"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { PiFile, PiX, PiCaretLeft, PiCaretRight } from "react-icons/pi";
import { Button } from "@/components/ui/button";

interface Attachment {
  type: "image" | "video" | "document";
  url: string;
  name?: string;
}

interface AttachmentViewerProps {
  isOpen: boolean;
  onClose: () => void;
  attachments: Attachment[];
  startIndex?: number;
}

const AttachmentViewer: React.FC<AttachmentViewerProps> = ({
  isOpen,
  onClose,
  attachments,
  startIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);

  useEffect(() => {
    setCurrentIndex(startIndex);
  }, [startIndex, isOpen]);

  if (!isOpen || attachments.length === 0) {
    return null;
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % attachments.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + attachments.length) % attachments.length
    );
  };

  const currentAttachment = attachments[currentIndex];

  return (
    <div className="fixed inset-0 bg-black/80 z-[500] flex items-center justify-center p-4">
      <div className="relative w-full h-full max-w-4xl max-h-4xl flex items-center justify-center">
        {currentAttachment.type === "image" && (
          <Image
            src={currentAttachment.url}
            alt={currentAttachment.name || "Full screen image"}
            layout="fill"
            objectFit="contain"
          />
        )}
        {currentAttachment.type === "video" && (
          <video src={currentAttachment.url} controls autoPlay className="max-w-full max-h-full" />
        )}
        {currentAttachment.type === "document" && (
          <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4">
            <PiFile className="h-32 w-32 text-gray-600" />
            <h3 className="text-xl font-semibold">{currentAttachment.name}</h3>
            <a
              href={currentAttachment.url}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="text-primary hover:underline"
            >
              Download File
            </a>
          </div>
        )}
      </div>

      <Button
        size="icon"
        className="absolute top-4 right-4 text-white hover:text-white"
        onClick={onClose}
      >
        <PiX className="h-6 w-6" />
      </Button>

      {attachments.length > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-white bg-white/10 hover:bg-white/20"
            onClick={handlePrev}
          >
            <PiCaretLeft className="h-8 w-8" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-white bg-white/10 hover:bg-white/20"
            onClick={handleNext}
          >
            <PiCaretRight className="h-8 w-8" />
          </Button>
        </>
      )}
    </div>
  );
};

export default AttachmentViewer;