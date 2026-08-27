"use client";

import React, { useState, useEffect, useRef } from "react";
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
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState<string | null>(null);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const [playbackTime, setPlaybackTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const requestMicPermission = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: true,
        });
        mediaStreamRef.current = stream;
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) audioChunksRef.current.push(event.data);
        };
        mediaRecorder.onstop = () => {
          const blob = new Blob(audioChunksRef.current, {
            type: mediaRecorder.mimeType || "audio/webm",
          });
          audioChunksRef.current = [];
          setRecordedBlob(blob);
          setRecordedBlobUrl(URL.createObjectURL(blob));
          setIsPreview(true);
          mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
        };
        mediaRecorder.start();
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

    return () => {
      mediaRecorderRef.current?.stop();
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, [onCancel, toast]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => setPlaybackTime(audio.currentTime);
    const handleDurationChange = () => setAudioDuration(audio.duration);
    const handlePlaybackEnd = () => {
      setIsPlaying(false);
      setPlaybackTime(0);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("durationchange", handleDurationChange);
    audio.addEventListener("loadedmetadata", handleDurationChange);
    audio.addEventListener("ended", handlePlaybackEnd);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("durationchange", handleDurationChange);
      audio.removeEventListener("loadedmetadata", handleDurationChange);
      audio.removeEventListener("ended", handlePlaybackEnd);
    };
  }, [isPreview]);

  const handleStopRecording = () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const handleSend = () => {
    if (recordedBlob) {
      onSend(recordedBlob);
    }
  };

  const handleDiscard = () => {
    setRecordedBlob(null);
    if (recordedBlobUrl) URL.revokeObjectURL(recordedBlobUrl);
    setRecordedBlobUrl(null);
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
          setPlaybackTime(0);
        }
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            console.error("Error playing audio:", error);
            setIsPlaying(false);
          });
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
    if (isNaN(timeInSeconds) || timeInSeconds < 0) {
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

  const displayDuration = audioDuration > 0 ? audioDuration : recordingDuration;
  const remainingTime = displayDuration - playbackTime;

  return (
    <div className="flex items-center gap-2 justify-between w-full h-full">
      {!isPreview ? (
        <div className="flex items-center gap-2">
          <span className="font-mono text-sm w-fit text-right">
            {formatTime(recordingDuration)}
          </span>
          <div className="flex h-10 flex-1 items-center justify-center gap-1">
            {Array.from({ length: 24 }).map((_, index) => (
              <span
                key={index}
                className="w-1 rounded-full bg-primary"
                style={{ height: `${12 + ((index * 17) % 20)}px` }}
              />
            ))}
          </div>
          <Button
            size="icon"
            variant="destructive"
            onClick={handleStopRecording}
          >
            <PiStop className="h-5 w-5" />
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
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
                    width: `${(playbackTime / displayDuration) * 100 || 0}%`,
                  }}
                />
              </div>
              <span className="text-xs font-mono w-16 text-right">
                {formatTime(remainingTime)}
              </span>
            </div>
            {recordedBlobUrl && <audio ref={audioRef} src={recordedBlobUrl} />}
          </div>
          <Button size="icon" variant="ghost" onClick={handleSend}>
            <PiPaperPlaneRight className="h-5 w-5" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default VoiceRecordingUI;
