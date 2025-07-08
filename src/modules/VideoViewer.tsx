"use client";

import React from "react";
import { PiX } from "react-icons/pi";
import { Button } from "@/components/ui/button";

interface VideoViewerProps {
  isOpen: boolean;
  onClose: () => void;
  src: string;
}

const VideoViewer: React.FC<VideoViewerProps> = ({ isOpen, onClose, src }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full h-full max-w-4xl max-h-4xl flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={src}
          controls
          autoPlay
          className="max-w-full max-h-full rounded-lg"
        />
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute top-4 right-4 text-white hover:text-white bg-white/10 hover:bg-white/20"
        onClick={onClose}
      >
        <PiX className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default VideoViewer;