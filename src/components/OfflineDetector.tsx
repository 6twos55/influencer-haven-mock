"use client";

import React, { useState, useEffect } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

const OfflineDetector = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      setTimeout(() => {
        setShowReconnected(false);
        window.location.reload();
      }, 2000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowReconnected(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline && !showReconnected) return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex items-center justify-center transition-opacity duration-300
        ${isOnline ? "bg-black/20" : "bg-black/80"}`}
    >
      {!isOnline ? (
        <div className="bg-white rounded-lg p-6 shadow-xl flex flex-col items-center gap-4 max-w-sm mx-4">
          <AlertCircle className="w-12 h-12 text-red-500" />
          <h2 className="text-xl font-semibold text-gray-900">
            No Internet Connection
          </h2>
          <p className="text-gray-600 text-center">
            Please check your internet connection and try again.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-lg p-3 shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4">
          <CheckCircle2 className="w-6 h-6 text-green-500" />
          <span className="text-green-600 font-medium">Back Online</span>
        </div>
      )}
    </div>
  );
};

export default OfflineDetector;
