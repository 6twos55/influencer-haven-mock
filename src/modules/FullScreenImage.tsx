import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  PiX,
  PiMagnifyingGlassPlus,
  PiMagnifyingGlassMinus,
} from 'react-icons/pi';

interface FullScreenImageProps {
  src: string;
  isOpen: boolean;
  onClose: () => void;
}

const FullScreenImage: React.FC<FullScreenImageProps> = ({
  src,
  isOpen,
  onClose,
}) => {
  const [zoom, setZoom] = useState(1);
  const [initialZoom, setInitialZoom] = useState(1);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPanPoint, setStartPanPoint] = useState({ x: 0, y: 0 });

  const backdropRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && src) {
      const img = new window.Image();
      img.src = src;
      img.onload = () => {
        const { naturalWidth, naturalHeight } = img;
        setDimensions({ width: naturalWidth, height: naturalHeight });

        const padding = 32; // p-4 on parent
        const screenWidth = window.innerWidth - padding;
        const screenHeight = window.innerHeight - padding;
        const widthRatio = screenWidth / naturalWidth;
        const heightRatio = screenHeight / naturalHeight;
        const calculatedZoom = Math.min(widthRatio, heightRatio, 1);

        setZoom(calculatedZoom);
        setInitialZoom(calculatedZoom);
        setPanOffset({ x: 0, y: 0 }); // Reset pan on new image
      };
    }
  }, [isOpen, src]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  // const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
  //   if (backdropRef.current === e.target) {
  //     onClose();
  //   }
  // };

  const handlePanStart = (clientX: number, clientY: number) => {
    if (zoom > initialZoom) {
      setIsPanning(true);
      setStartPanPoint({
        x: clientX - panOffset.x,
        y: clientY - panOffset.y,
      });
    }
  };

  const handlePanMove = (clientX: number, clientY: number) => {
    if (isPanning) {
      const x = clientX - startPanPoint.x;
      const y = clientY - startPanPoint.y;
      setPanOffset({ x, y });
    }
  };

  const handlePanEnd = () => {
    setIsPanning(false);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    handlePanStart(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handlePanMove(e.clientX, e.clientY);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      handlePanStart(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      handlePanMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  const handleZoom = (newZoom: number) => {
    setZoom(newZoom);
    if (newZoom <= initialZoom) {
      setPanOffset({ x: 0, y: 0 });
    }
  };

  const isDraggable = zoom > initialZoom;

  if (!isOpen) return null;

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[1000] bg-black bg-opacity-75 flex items-center justify-center p-4"
      onMouseMove={handleMouseMove}
      onMouseUp={handlePanEnd}
      onTouchMove={handleTouchMove}
      onTouchEnd={handlePanEnd}
    >
      <div
        ref={imageContainerRef}
        className="relative flex items-center justify-center"
        style={{
          cursor: isDraggable ? (isPanning ? 'grabbing' : 'grab') : 'default',
        }}
        onMouseDown={handleMouseDown}
        onMouseLeave={handlePanEnd}
        onTouchStart={handleTouchStart}
      >
        <div
          className="transition-transform duration-200"
          style={{
            transform: `scale(${zoom}) translate(${panOffset.x / zoom}px, ${panOffset.y / zoom}px)`,
          }}
        >
          {dimensions.width > 0 && (
            <Image
              src={src}
              alt="Full screen"
              width={dimensions.width}
              height={dimensions.height}
              className="max-w-none max-h-none"
              draggable="false"
            />
          )}
        </div>
      </div>
      <div className="absolute top-4 right-4 flex items-center gap-2">
        <button
          onClick={() => handleZoom(zoom + 0.1)}
          className={`p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-colors ${zoom >= initialZoom + 0.5 ? "opacity-50 cursor-not-allowed" : ""}`}
          disabled={zoom >= initialZoom + 0.5}
        >
          <PiMagnifyingGlassPlus size={20} />
        </button>
        <button
          onClick={() => handleZoom(Math.max(initialZoom, zoom - 0.1))}
          className={`p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-colors ${zoom <= initialZoom ? "opacity-50 cursor-not-allowed" : ""}`}
          disabled={zoom <= initialZoom}
        >
          <PiMagnifyingGlassMinus size={20} />
        </button>
        <button
          onClick={onClose}
          className="p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-colors"
        >
          <PiX size={20} />
        </button>
      </div>
    </div>
  );
};

export default FullScreenImage;
