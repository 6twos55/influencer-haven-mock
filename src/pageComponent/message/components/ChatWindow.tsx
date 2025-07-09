"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IoPersonSharp } from "react-icons/io5";
import {
  PiDotsThreeBold,
  PiPaperPlaneRight,
  PiPlus,
  PiX,
  PiFile,
  PiImage,
  PiFilmStrip,
  PiCheck,
  PiChecksBold,
  PiMicrophone,
} from "react-icons/pi";
import { RiDeleteBin6Line } from "react-icons/ri";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ConfirmPopUp from "@/modules/ConfirmPopUp";
import { useChatContext } from "@/components/provider/ChatContext";
import apiRequest from "../../../../utils/apiRequest";
import { MessageChat } from "../../../../utils/type";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/store/index";
import { ChatSkeletonLoader } from "@/modules/Loading";
import Link from "next/link";
import AvatarComp from "@/modules/AvatarComp";
import { convertBlobToDataURI } from "../../../../utils/fileConverter";

import FullScreenImage from "@/modules/FullScreenImage";
import AttachmentGrid from "@/modules/AttachmentGrid";
import AttachmentViewer from "@/modules/AttachmentViewer";
import VideoViewer from "@/modules/VideoViewer";
import VoiceRecordingUI from "@/modules/VoiceRecordingUI";

interface Attachment {
  id: string;
  type: "image" | "video" | "document";
  name: string;
  file: File;
  previewUrl?: string;
}

interface ViewerAttachment {
  type: "image" | "video" | "document";
  url: string;
  name?: string;
}

interface ChatWindowProps {
  chatId: string;
  recipientId: string;
  onClearChatSuccess?: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  chatId,
  recipientId,
  onClearChatSuccess,
}) => {
  const { toast } = useToast();
  const { selectedChatData } = useChatContext();
  const [messages, setMessages] = useState<MessageChat[]>([]);
  const [input, setInput] = useState("");
  const [showMediaSelector, setShowMediaSelector] = useState(false);
  const [selectedAttachments, setSelectedAttachments] = useState<Attachment[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [isClearingChat, setIsClearingChat] = useState(false);
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [isAttachmentViewerOpen, setIsAttachmentViewerOpen] = useState(false);
  const [viewerAttachments, setViewerAttachments] = useState<
    ViewerAttachment[]
  >([]);
  const [viewerStartIndex, setViewerStartIndex] = useState(0);
  const [inputMode, setInputMode] = useState<"text" | "voice">("text");

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const userData = useSelector((state: RootState) => state.auth);

  const inputLength = input.trim().length;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = inputRef.current.scrollHeight + "px";
    }
  }, [input]);

  const fetchMessageConversationData = useCallback(async () => {
    if (!chatId) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log("🔵 Fetching messages for chatId:", chatId);

      const response = await apiRequest(
        "GET",
        `/message/get-message/${chatId}`
      );

      console.log("🟢 Fetch messages response:", response);

      if (response?.data && Array.isArray(response.data)) {
        setMessages(response.data);
        console.log(
          "✅ Messages set successfully:",
          response.data.length,
          "messages"
        );
      } else {
        console.error("❌ Invalid data format received:", response);
        setError("Invalid data format received from server");
      }
    } catch (err) {
      console.error("❌ Error fetching messages:", err);
      toast({
        title: "Error",
        description: `Error fetching messages: ${err}`,
        variant: "destructive",
      });
      setError(`Failed to fetch messages: ${err}`);
    } finally {
      setIsLoading(false);
    }
  }, [chatId]);

  const handleClearChat = async () => {
    setIsClearingChat(true);
    try {
      console.log("🔵 Clearing chat for chatId:", chatId);

      const response = await apiRequest(
        "DELETE",
        `/message/delete-message/${chatId}`
      );

      console.log("🟢 Clear chat response:", response);

      if (response.success) {
        setMessages([]);
        console.log("✅ Chat cleared successfully");
        toast({
          title: "Success",
          description: "Chat cleared successfully",
        });
        onClearChatSuccess?.();
      } else {
        console.error("❌ Failed to clear chat:", response);
        toast({
          title: "Error",
          description: response.message || "Failed to clear chat",
          variant: "destructive",
        });
      }
    } catch (err) {
      console.error("❌ Error clearing chat:", err);
      toast({
        title: "Error",
        description: `Failed to clear chat: ${err}`,
        variant: "destructive",
      });
    } finally {
      setIsClearingChat(false);
    }
  };

  useEffect(() => {
    fetchMessageConversationData();
  }, [fetchMessageConversationData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSendVoiceNote = async (blob: Blob) => {
    setSendingMessage(true);
    try {
      console.log(
        "🔵 Converting voice blob to data URI, blob size:",
        blob.size
      );

      const audioBase64 = await convertBlobToDataURI(blob);
      console.log("🟡 Audio base64 created, length:", audioBase64.length);

      const uploadPayload = {
        file: audioBase64,
      };
      console.log("🔵 Uploading audio with payload:", uploadPayload);

      const audioUploadResponse = await apiRequest(
        "POST",
        "/upload/any",
        uploadPayload
      );
      console.log("🟢 Audio upload response:", audioUploadResponse);

      const audioSrc = audioUploadResponse.data;

      const messagePayload = {
        message: "", // Ensure message is not empty
        audio: audioSrc,
        image: [],
        video: [],
        document: [],
      };

      console.log("🔵 Sending voice message with payload:", messagePayload);
      console.log("🔵 Sending to endpoint:", `/message/send-message/${chatId}`);

      const sendResponse = await apiRequest(
        "POST",
        `/message/send-message/${chatId}`,
        messagePayload
      );

      console.log("🟢 Send voice message response:", sendResponse);

      if (!sendResponse.success) {
        console.error("❌ Failed to send voice message:", sendResponse);
        toast({
          title: "Error",
          description: `Failed to send message: ${sendResponse.message}`,
          variant: "destructive",
        });
      }

      const currentDate = new Date();
      const newMessage: MessageChat = {
        messageId: sendResponse.data?.messageId || Date.now().toString(),
        role: "user",
        unread: true,
        content: "",
        date: currentDate.toDateString(),
        time: currentDate.toLocaleTimeString(),
        audioSrc: audioSrc,
      };

      console.log(
        "✅ Voice message sent successfully, new message:",
        newMessage
      );
      setMessages((prevMessages) => [...prevMessages, newMessage]);
      setInputMode("text");
    } catch (error) {
      console.error("❌ Error sending voice note:", error);
      toast({
        title: "Error",
        description: `Failed to send voice note: ${error}`,
        variant: "destructive",
      });
    } finally {
      setSendingMessage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((input.trim() || selectedAttachments.length > 0) && !sendingMessage) {
      setSendingMessage(true);

      try {
        console.log("🔵 Starting message submission");
        console.log("🔵 Input text:", input.trim());
        console.log("🔵 Selected attachments:", selectedAttachments);

        const fileUploads = await Promise.all(
          selectedAttachments.map(async (attachment) => {
            try {
              console.log(
                "🔵 Processing attachment:",
                attachment.name,
                "type:",
                attachment.type
              );

              const dataUri = await convertBlobToDataURI(attachment.file);
              console.log(
                "🟡 Converted attachment to data URI, length:",
                dataUri.length
              );

              const uploadPayload = {
                file: dataUri,
              };
              console.log(
                "🔵 Uploading attachment with payload:",
                uploadPayload
              );

              const fileUploadResponse = await apiRequest(
                "POST",
                "/upload/any",
                uploadPayload
              );

              console.log(
                "🟢 File upload response for",
                attachment.name,
                ":",
                fileUploadResponse
              );

              return {
                type: attachment.type,
                url: fileUploadResponse.data,
                name: attachment.name,
              };
            } catch (error) {
              console.error(
                "❌ Error uploading attachment:",
                attachment.name,
                error
              );
              toast({
                title: "Error",
                description: `Error uploading ${attachment.type}: ${error}`,
                variant: "destructive",
              });
              throw error;
            }
          })
        );

        console.log("🟢 All file uploads completed:", fileUploads);

        const imageSrcs = fileUploads
          .filter((file) => file.type === "image")
          .map((file) => file.url);

        const videoSrcs = fileUploads
          .filter((file) => file.type === "video")
          .map((file) => file.url);

        const documentSrcs = fileUploads
          .filter((file) => file.type === "document")
          .map((file) => file.url);

        const messagePayload: {
          message?: string;
          image?: string[];
          video?: string[];
          document?: string[];
        } = {};

        if (input.trim()) {
          messagePayload.message = input.trim();
        }
        if (imageSrcs.length > 0) {
          messagePayload.image = imageSrcs;
        }
        if (videoSrcs.length > 0) {
          messagePayload.video = videoSrcs;
        }
        if (documentSrcs.length > 0) {
          messagePayload.document = documentSrcs;
        }

        console.log("🔵 Final message payload:", messagePayload);
        console.log(
          "🔵 Sending to endpoint:",
          `/message/send-message/${chatId}`
        );

        const sendResponse = await apiRequest(
          "POST",
          `/message/send-message/${chatId}`,
          messagePayload
        );

        console.log("🟢 Send message response:", sendResponse);

        if (!sendResponse.success) {
          console.error("❌ Failed to send message:", sendResponse);
          toast({
            title: "Error",
            description: `Failed to send message: ${sendResponse.message}`,
            variant: "destructive",
          });
        }

        const currentDate = new Date();
        const newMessage: MessageChat = {
          messageId: sendResponse.data?.messageId || Date.now().toString(),
          role: "user",
          unread: true,
          content: input.trim(),
          date: currentDate.toDateString(),
          time: currentDate.toLocaleTimeString(),
        };

        if (imageSrcs.length > 0) {
          newMessage.imageSrc = imageSrcs;
        }
        if (videoSrcs.length > 0) {
          newMessage.videoSrc = videoSrcs;
        }
        if (documentSrcs.length > 0) {
          newMessage.documentSrc = documentSrcs;
        }

        console.log("✅ Message sent successfully, new message:", newMessage);
        setMessages((prevMessages) => [...prevMessages, newMessage]);

        setInput("");
        setSelectedAttachments([]);
      } finally {
        setSendingMessage(false);
      }
    }
  };

  const toggleMediaSelector = () => {
    if (inputRef.current) {
      inputRef.current.blur();
    }
    setShowMediaSelector(!showMediaSelector);
  };

  const handleFileSelect = (type: "image" | "video" | "document") => {
    let inputRef;
    if (type === "image") {
      inputRef = imageInputRef;
    } else if (type === "video") {
      inputRef = videoInputRef;
    } else {
      inputRef = fileInputRef;
    }

    if (inputRef.current) {
      inputRef.current.click();
    }

    setShowMediaSelector(false);
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "image" | "video" | "document"
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    console.log(
      "🔵 File selection changed, type:",
      type,
      "files count:",
      files.length
    );

    for (const file of Array.from(files)) {
      try {
        console.log(
          "🔵 Processing file:",
          file.name,
          "size:",
          file.size,
          "type:",
          file.type
        );

        const maxSize = type === "video" ? 50 * 1024 * 1024 : 10 * 1024 * 1024; // 50MB for video, 10MB for others
        if (file.size > maxSize) {
          const sizeInMB = Math.round(file.size / 1024 / 1024);
          const maxSizeInMB = Math.round(maxSize / 1024 / 1024);
          console.warn(
            "⚠️ File too large:",
            file.name,
            sizeInMB + "MB",
            "max:",
            maxSizeInMB + "MB"
          );
          toast({
            title: "File too large",
            description: `${file.name} (${sizeInMB}MB) exceeds the maximum size of ${maxSizeInMB}MB`,
            variant: "destructive",
          });
          continue;
        }

        let previewUrl;
        if (type === "image" || type === "video") {
          previewUrl = URL.createObjectURL(file);
          console.log("🟡 Created preview URL for", file.name, ":", previewUrl);
        }

        const newAttachment: Attachment = {
          id:
            Date.now().toString() + Math.random().toString(36).substring(2, 9),
          type,
          name: file.name,
          file: file,
          previewUrl,
        };

        console.log("✅ File processed successfully:", newAttachment);
        setSelectedAttachments((prev) => [...prev, newAttachment]);
      } catch (error) {
        console.error("❌ Error processing file:", file.name, error);
        toast({
          title: "Error",
          description: `Failed to process file: ${error}`,
          variant: "destructive",
        });
      }
    }

    e.target.value = "";
  };

  const removeAttachment = (id: string) => {
    console.log("🔵 Removing attachment with id:", id);
    setSelectedAttachments((prev) => {
      const attachment = prev.find((a) => a.id === id);
      if (attachment?.previewUrl) {
        URL.revokeObjectURL(attachment.previewUrl);
        console.log("🟡 Revoked preview URL for:", attachment.name);
      }
      return prev.filter((a) => a.id !== id);
    });
  };

  const formatDateForDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();

    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();

    const shouldShowYear = year !== today.getFullYear();

    return `${month} ${day}${shouldShowYear ? `, ${year}` : ""}`;
  };

  const formatTime = (timeString: string) => {
    const [time, modifier] = timeString.split(" ");
    const [hours, minutes, seconds] = time.split(":");

    const formattedTime = `${hours}:${minutes} ${modifier}`;

    return formattedTime;
  };

  const groupMessagesByDate = () => {
    const groups: { date: string; messages: MessageChat[] }[] = [];
    let currentDate = "";

    messages.forEach((message) => {
      if (message.date !== currentDate) {
        currentDate = message.date;
        groups.push({
          date: currentDate,
          messages: [message],
        });
      } else {
        groups[groups.length - 1].messages.push(message);
      }
    });

    return groups;
  };

  if (isLoading) {
    return (
      <div className="h-full w-full flex items-center justify-center flex-col text-gray-500">
        <ChatSkeletonLoader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-red-500 p-4">
        <p className="mb-2">{error}</p>
        <Button onClick={fetchMessageConversationData} variant="outline">
          Retry
        </Button>
      </div>
    );
  }

  const messageGroups = groupMessagesByDate();

  return (
    <div className="h-full flex flex-col">
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => handleFileChange(e, "document")}
        className="hidden"
        accept=".pdf,.doc,.docx,.xls,.xlsx,.txt"
      />
      <input
        type="file"
        ref={imageInputRef}
        onChange={(e) => handleFileChange(e, "image")}
        className="hidden"
        accept="image/*"
        multiple
      />
      <input
        type="file"
        ref={videoInputRef}
        onChange={(e) => handleFileChange(e, "video")}
        className="hidden"
        accept="video/*"
        multiple
      />

      <div className="md:flex hidden items-center justify-between p-4 border-b dark:border-[#888]">
        <div className="flex items-center gap-2">
          <Link
            className="flex items-center gap-2 hover:underline"
            href={`/user/${selectedChatData?.id}`}
          >
            <AvatarComp
              avatar={selectedChatData?.avatar || ""}
              isActive={selectedChatData?.isActive}
            />
            <h2 className="text-xl font-bold">
              {selectedChatData?.firstName || "Unknown"}{" "}
              {selectedChatData?.lastName || ""}
            </h2>
          </Link>

          {selectedChatData?.isActive && (
            <div className="text-[#1b7b0c] text-[10px]">Active</div>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <PiDotsThreeBold className="h-6 w-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bg-[#f1f1f1] dark:bg-[#121212] dark:border-gray-500 !rounded-md"
          >
            <DropdownMenuItem asChild>
              <ConfirmPopUp
                triggerText={
                  <div className="flex items-center gap-2 cursor-pointer">
                    <RiDeleteBin6Line />
                    <span>Clear chat</span>
                  </div>
                }
                title="Clear Chat"
                description="Are you sure you want to clear this chat? This action cannot be undone."
                handleConfirm={handleClearChat}
                loading={isClearingChat}
              />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-2 h-full">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500">
            No messages yet. Start a conversation!
          </div>
        ) : (
          messageGroups.map((group, groupIndex) => (
            <div key={`group-${groupIndex}`}>
              <div className="flex justify-center my-4">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-full px-4 py-1 text-xs text-gray-500 dark:text-gray-300">
                  {formatDateForDisplay(group.date)}
                </div>
              </div>

              {group.messages.map((message) => (
                <div
                  key={message.messageId}
                  className={`flex mb-2 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`flex items-end max-w-[70%] ${
                      message.role === "user" ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <Avatar className="h-5 w-5 md:h-6 md:w-6 mx-2">
                      <AvatarImage
                        className="object-cover"
                        src={
                          message.role === "user"
                            ? userData.avatar
                            : selectedChatData?.avatar || ""
                        }
                      />
                      <AvatarFallback className="bg-gray-200">
                        <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`flex flex-col ${
                        message.role === "user" ? "items-end" : "items-start"
                      }`}
                    >
                      <div
                        className={`p-2 ${
                          message.role === "user"
                            ? "bg-primary text-white rounded-tl-lg rounded-bl-lg rounded-tr-lg"
                            : "bg-gray-200 dark:text-[#000] dark:bg-[#cbcbcb] rounded-tr-lg rounded-br-lg rounded-tl-lg"
                        }`}
                      >
                        {message.audioSrc ? (
                          <audio src={message.audioSrc} controls />
                        ) : (
                          (() => {
                            const allAttachments = [
                              ...(message.imageSrc?.map((url) => ({
                                type: "image" as const,
                                url,
                              })) || []),
                              ...(message.videoSrc?.map((url) => ({
                                type: "video" as const,
                                url,
                              })) || []),
                              ...(message.documentSrc?.map((url, idx) => ({
                                type: "document" as const,
                                url,
                                name:
                                  url.split("/").pop() || `Document ${idx + 1}`,
                              })) || []),
                            ];

                            return (
                              <>
                                {allAttachments.length > 0 && (
                                  <div className="mb-2">
                                    <AttachmentGrid
                                      attachments={allAttachments}
                                      onAttachmentClick={(index) => {
                                        if (allAttachments.length > 1) {
                                          setViewerAttachments(allAttachments);
                                          setViewerStartIndex(index);
                                          setIsAttachmentViewerOpen(true);
                                        } else {
                                          const attachment = allAttachments[0];
                                          if (attachment.type === "image") {
                                            setFullScreenImage(attachment.url);
                                          } else if (
                                            attachment.type === "video"
                                          ) {
                                            setVideoSrc(attachment.url);
                                          } else if (
                                            attachment.type === "document"
                                          ) {
                                            window.open(
                                              attachment.url,
                                              "_blank"
                                            );
                                          }
                                        }
                                      }}
                                    />
                                  </div>
                                )}
                                <div className="whitespace-pre-wrap">
                                  {message.content}
                                </div>
                              </>
                            );
                          })()
                        )}
                      </div>
                      <div className="flex items-center mt-1 text-xs text-gray-500">
                        <span>{formatTime(message.time)}</span>

                        {message.role === "user" && (
                          <span className="ml-1">
                            {message.unread ? (
                              <PiCheck className="h-3 w-3 text-gray-400" />
                            ) : (
                              <PiChecksBold className="h-3 w-3 text-gray-400" />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {fullScreenImage && (
        <FullScreenImage
          src={fullScreenImage}
          isOpen={!!fullScreenImage}
          onClose={() => setFullScreenImage(null)}
        />
      )}

      <VideoViewer
        isOpen={!!videoSrc}
        onClose={() => setVideoSrc(null)}
        src={videoSrc || ""}
      />

      <AttachmentViewer
        isOpen={isAttachmentViewerOpen}
        onClose={() => setIsAttachmentViewerOpen(false)}
        attachments={viewerAttachments}
        startIndex={viewerStartIndex}
      />

      <div className="mt-auto sticky bottom-0">
        {showMediaSelector && (
          <div className="px-4 py-3 md:w-[50%] flex items-center gap-4">
            <div
              onClick={() => handleFileSelect("document")}
              className="flex rounded-full items-center cursor-pointer hover:bg-primary/15 p-2 px-4 border border-[#888] h-auto flex-1 gap-2"
            >
              <PiFile className="h-4 w-4" />
              <span className="text-xs">Document</span>
            </div>
            <div
              onClick={() => handleFileSelect("image")}
              className="flex rounded-full items-center cursor-pointer hover:bg-primary/15 p-2 px-4 border border-[#888] h-auto flex-1 gap-2"
            >
              <PiImage className="h-4 w-4" />
              <span className="text-xs">Photo</span>
            </div>
            <div
              onClick={() => handleFileSelect("video")}
              className="flex rounded-full items-center cursor-pointer hover:bg-primary/15 p-2 px-4 border border-[#888] h-auto flex-1 gap-2"
            >
              <PiFilmStrip className="h-4 w-4" />
              <span className="text-xs">Video</span>
            </div>
          </div>
        )}

        {selectedAttachments.length > 0 && (
          <div className="px-4 py-2 border-t dark:border-[#888] w-full">
            <div
              className="flex items-center gap-2 overflow-x-auto scrollable pb-2"
              style={{ scrollbarWidth: "thin" }}
            >
              {selectedAttachments.map((attachment) => (
                <div
                  key={attachment.id}
                  className="relative border rounded-md p-1 flex flex-col items-center gap-2 flex-none"
                >
                  {attachment.type === "image" && attachment.previewUrl && (
                    <Image
                      src={attachment.previewUrl}
                      alt={attachment.name}
                      width={80}
                      height={80}
                      className="object-cover w-14 h-14 rounded-md"
                    />
                  )}
                  {attachment.type === "video" && attachment.previewUrl && (
                    <video
                      src={attachment.previewUrl}
                      controls
                      className="w-20 h-14"
                    />
                  )}
                  {attachment.type === "document" && (
                    <div className="flex flex-col overflow-hidden items-center justify-center w-12 h-14">
                      <PiFile className="h-8 w-8" />
                      <span className="text-xs px-2 truncate line-clamp-1 text-gray-600 dark:text-gray-300">
                        {attachment.name}
                      </span>
                    </div>
                  )}
                  <button
                    className="pointer-events-auto absolute top-1 right-1 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-1 transition-all duration-200"
                    onClick={() => removeAttachment(attachment.id)}
                  >
                    <PiX className="h-2.5 w-2.5 text-white" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="p-2 mx-4 md:mx-0 mb-4 rounded-xl border dark:border-[#888]">
          {inputMode === "voice" ? (
            <VoiceRecordingUI
              onCancel={() => setInputMode("text")}
              onSend={handleSendVoiceNote}
            />
          ) : (
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                type="button"
                onClick={toggleMediaSelector}
                disabled={sendingMessage}
              >
                <PiPlus
                  className={`transform transition-transform duration-200 ${
                    showMediaSelector ? "rotate-45" : "rotate-0"
                  }`}
                />
              </Button>

              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInputChange}
                placeholder="Type your message..."
                className="flex-grow p-2 outline-none rounded-md text-[16px] resize-none overflow-hidden"
                disabled={sendingMessage}
                rows={1}
              />
              {inputLength > 0 || selectedAttachments.length > 0 ? (
                <Button type="submit" size={"icon"} disabled={sendingMessage}>
                  {sendingMessage ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  ) : (
                    <PiPaperPlaneRight />
                  )}
                </Button>
              ) : (
                <Button
                  size="icon"
                  variant="ghost"
                  type="button"
                  onClick={() => setInputMode("voice")}
                >
                  <PiMicrophone />
                </Button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
