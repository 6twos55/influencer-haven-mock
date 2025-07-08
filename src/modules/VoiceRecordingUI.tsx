"use client";

import React, { useState, useEffect, useRef } from "react";
import { ReactMic, ReactMicStopEvent } from "react-mic";
import { Button } from "@/components/ui/button";
import {
  PiStop,
  PiPaperPlaneRight,
  PiTrash,
  PiPlay,
  PiPause,
} from "react-icons/pi";
import { useToast } from "@/hooks/use-toast";

interface VoiceRecordingUIProps {
  onCancel: () => void;
  onSend: (blob: Blob) => void;
}

const VoiceRecordingUI: React.FC<VoiceRecordingUIProps> = ({
  onCancel,
  onSend,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isPreview, setIsPreview] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<ReactMicStopEvent | null>(
    null
  );
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  // Request microphone permission on mount
  useEffect(() => {
    const requestMicPermission = async () => {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsRecording(true);
      } catch (err) {
        toast({
          title: "Microphone Access Denied",
          description:
            "Please allow microphone access in your browser settings to record audio.",
          variant: "destructive",
        });
        onCancel();
      }
    };
    requestMicPermission();
  }, [onCancel, toast]);

  // Timer for recording duration
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const handleStopRecording = (blob: ReactMicStopEvent) => {
    setRecordedBlob(blob);
    setIsRecording(false);
    setIsPreview(true);
  };

  const handleSend = () => {
    if (recordedBlob) {
      onSend(recordedBlob.blob);
    }
  };

  const handleDiscard = () => {
    setRecordedBlob(null);
    setIsPreview(false);
    onCancel();
  };

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        if (audioRef.current.currentTime >= audioDuration) {
          audioRef.current.currentTime = 0;
        }
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => setIsPlaying(false));
        }
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && audioDuration > 0) {
      const progressBar = e.currentTarget;
      const rect = progressBar.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = clickX / progressBar.offsetWidth;
      const newTime = percentage * audioDuration;
      audioRef.current.currentTime = newTime;
      setPlaybackTime(newTime);
    }
  };

  const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds) || !isFinite(timeInSeconds) || timeInSeconds < 0) {
      return "00:00";
    }
    const minutes = Math.floor(timeInSeconds / 60)
      .toString()
      .padStart(2, "0");
    const seconds = Math.floor(timeInSeconds % 60)
      .toString()
      .padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  const totalDuration = audioDuration > 0 ? audioDuration : recordingDuration;

  return (
    <div className="flex items-center justify-between w-full h-full p-2">
      {/* Hidden audio element for playback control */}
      {isPreview && recordedBlob?.blobURL && (
        <audio
          ref={audioRef}
          src={recordedBlob.blobURL}
          onLoadedMetadata={() => {
            if (audioRef.current) setAudioDuration(audioRef.current.duration);
          }}
          onTimeUpdate={() => {
            if (audioRef.current) setPlaybackTime(audioRef.current.currentTime);
          }}
          onEnded={() => {
            setIsPlaying(false);
            setPlaybackTime(0);
            if (audioRef.current) audioRef.current.currentTime = 0;
          }}
        />
      )}

      {!isPreview ? (
        <>
          <Button
            size="icon"
            variant="destructive"
            onClick={() => setIsRecording(false)} // This will trigger onStop
          >
            <PiStop className="h-5 w-5" />
          </Button>
          <ReactMic
            record={isRecording}
            className="sound-wave w-full h-10"
            onStop={handleStopRecording}
            strokeColor="#6b46c1"
            backgroundColor="transparent"
          />
          <span className="font-mono text-sm w-24 text-right">
            {formatTime(recordingDuration)}
          </span>
        </>
      ) : (
        <>
          <Button size="icon" variant="ghost" onClick={handleDiscard}>
            <PiTrash className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-2 w-full">
            <Button size="icon" variant="ghost" onClick={togglePlayPause}>
              {isPlaying ? (
                <PiPause className="h-5 w-5" />
              ) : (
                <PiPlay className="h-5 w-5" />
              )}
            </Button>
            <div className="flex-grow flex items-center gap-2">
              <div
                className="w-full h-1.5 bg-gray-200 dark:bg-gray-600 rounded-full cursor-pointer relative"
                onClick={handleSeek}
              >
                <div
                  className="h-full bg-primary rounded-full absolute top-0 left-0"
                  style={{
                    width: `${(playbackTime / totalDuration) * 100 || 0}%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono w-16 text-right">
                {formatTime(totalDuration)}
              </span>
            </div>
          </div>
          <Button size="icon" variant="ghost" onClick={handleSend}>
            <PiPaperPlaneRight className="h-5 w-5" />
          </Button>
        </>
      )}
    </div>
  );
};

export default VoiceRecordingUI;