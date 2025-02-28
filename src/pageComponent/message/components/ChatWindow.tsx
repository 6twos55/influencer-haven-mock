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
} from "react-icons/pi";
import { useChatContext } from "@/components/provider/ChatContext";
import apiRequest from "../../../../utils/apiRequest";
import { MessageChat } from "../../../../utils/type";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/store/index";

interface Attachment {
  id: string;
  type: "image" | "video" | "document";
  name: string;
  file: File;
  previewUrl?: string;
}

interface ChatWindowProps {
  chatId: string;
  recipientId: string;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chatId, recipientId }) => {
  const { selectedChatData } = useChatContext();
  const [messages, setMessages] = useState<MessageChat[]>([]);
  const [input, setInput] = useState("");
  const [showMediaSelector, setShowMediaSelector] = useState(false);
  const [selectedAttachments, setSelectedAttachments] = useState<Attachment[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const userData = useSelector((state: RootState) => state.auth);

  const inputLength = input.trim().length;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const fetchMessageConversationData = useCallback(async () => {
    if (!chatId) {
      console.log("No chatId provided");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      console.log(`Fetching messages for chat ID: ${chatId}`);
      const response = await apiRequest(
        "GET",
        `/message/get-message/${chatId}`
      );

      if (response?.data && Array.isArray(response.data)) {
        setMessages(response.data);
      } else {
        setError("Invalid data format received from server");
      }
    } catch (err) {
      console.error("Error fetching messages:", err);
      setError(`Failed to fetch messages: ${err}`);
    } finally {
      setIsLoading(false);
    }
  }, [chatId]);

  useEffect(() => {
    fetchMessageConversationData();
  }, [fetchMessageConversationData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() || selectedAttachments.length > 0) {
      // Create a new message object that matches the expected format
      const newMessage: MessageChat = {
        messageId: Date.now().toString(),
        role: "user",
        unread: false,
        content: input.trim(),
        date: new Date().toDateString(),
        time: new Date().toLocaleTimeString(),
      };

      // Add image/video sources if attachments exist
      if (selectedAttachments.length > 0) {
        const imageSrcs = selectedAttachments
          .filter((a) => a.type === "image")
          .map((a) => a.previewUrl || "");

        const videoSrcs = selectedAttachments
          .filter((a) => a.type === "video")
          .map((a) => a.previewUrl || "");

        if (imageSrcs.length > 0) {
          newMessage.imageSrc = imageSrcs;
        }

        if (videoSrcs.length > 0) {
          newMessage.videoSrc = videoSrcs;
        }
      }

      setMessages((prevMessages) => {
        const updatedMessages = [...prevMessages, newMessage];
        console.log("Updated messages after adding new one:", updatedMessages);
        return updatedMessages;
      });

      setInput("");
      setSelectedAttachments([]);

      // Here you would send the message to your API
      console.log(
        `Sending message to ${recipientId} in chat ${chatId}:`,
        newMessage
      );
    }
  };

  const toggleMediaSelector = () => {
    // Unfocus the keyboard by blurring the input field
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

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "image" | "video" | "document"
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    // Process each selected file
    Array.from(files).forEach((file) => {
      // Create preview URL for images
      let previewUrl;
      if (type === "image" || type === "video") {
        previewUrl = URL.createObjectURL(file);
      }

      const newAttachment: Attachment = {
        id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
        type,
        name: file.name,
        file: file,
        previewUrl,
      };

      setSelectedAttachments((prev) => [...prev, newAttachment]);
    });

    // Reset the input value so the same file can be selected again
    e.target.value = "";
  };

  const removeAttachment = (id: string) => {
    setSelectedAttachments((prev) => {
      const attachment = prev.find((a) => a.id === id);
      if (attachment?.previewUrl) {
        URL.revokeObjectURL(attachment.previewUrl);
      }
      return prev.filter((a) => a.id !== id);
    });
  };

  // Function to format date for display
  const formatDateForDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();

    const day = date.getDate();
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();

    // Only show year if it's different from current year
    const shouldShowYear = year !== today.getFullYear();

    return `${month} ${day}${shouldShowYear ? `, ${year}` : ""}`;
  };

  const formatTime = (timeString: string) => {
    const date = new Date(`2000-01-01 ${timeString}`); // Adding a fake date to parse
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  // Group messages by date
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

  // Show loading state
  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        Loading messages...
      </div>
    );
  }

  // Show error state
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

  if (!chatId || !recipientId) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        Select a chat to start messaging
      </div>
    );
  }

  // Debug message if messages array is empty
  if (messages.length === 0) {
    console.log("No messages to display");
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
          <Avatar className="h-8 w-8">
            <AvatarImage
              className="object-cover"
              src={selectedChatData?.avatar || ""}
            />
            <AvatarFallback>
              <IoPersonSharp className="text-lg text-gray-400" />
            </AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-bold">
            {selectedChatData?.firstName || "Unknown"}{" "}
            {selectedChatData?.lastName || ""}
          </h2>
        </div>

        <Button variant="ghost" size="icon">
          <PiDotsThreeBold className="h-6 w-6" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-2">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-500">
            No messages yet. Start a conversation!
          </div>
        ) : (
          messageGroups.map((group, groupIndex) => (
            <div key={`group-${groupIndex}`}>
              {/* Date separator */}
              <div className="flex justify-center my-4">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-full px-4 py-1 text-xs text-gray-500 dark:text-gray-300">
                  {formatDateForDisplay(group.date)}
                </div>
              </div>

              {/* Messages for this date */}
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
                        className={`p-2 px-4 ${
                          message.role === "user"
                            ? "bg-primary text-white rounded-tl-lg rounded-bl-lg rounded-tr-lg"
                            : "bg-gray-200 dark:text-[#000] dark:bg-[#cbcbcb] rounded-tr-lg rounded-br-lg rounded-tl-lg"
                        }`}
                      >
                        {message.imageSrc && message.imageSrc.length > 0 && (
                          <div className="mb-2 flex flex-wrap gap-2">
                            {message.imageSrc.map((src, idx) => (
                              <Image
                                key={idx}
                                src={src || "/api/placeholder/80/80"}
                                alt="Image"
                                height={100}
                                width={100}
                                className="max-w-[40%] min-w-full h-auto max-h-48 object-cover rounded-md"
                              />
                            ))}
                          </div>
                        )}

                        {message.videoSrc && message.videoSrc.length > 0 && (
                          <div className="mb-2 flex flex-wrap gap-2">
                            {message.videoSrc.map((src, idx) => (
                              <video
                                key={idx}
                                src={src}
                                controls
                                className="max-w-[40%] min-w-full h-auto max-h-48 object-cover rounded-md"
                              />
                            ))}
                          </div>
                        )}

                        {message.content}
                      </div>
                      <div className="flex items-center mt-1 text-xs text-gray-500">
                        <span>{formatTime(message.time)}</span>

                        {/* Read receipt icons - only show for user messages */}
                        {message.role === "user" && (
                          <span className="ml-1">
                            {message.unread ? (
                              <PiChecksBold className="h-3 w-3 text-gray-400" />
                            ) : (
                              <PiCheck className="h-3 w-3 text-gray-400" />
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

      {/* Fixed bottom section for media selector, attachments and input */}
      <div className="mt-auto">
        {showMediaSelector && (
          <div className="px-4 py-3 md:w-[50%] flex items-center gap-4">
            <Button
              onClick={() => handleFileSelect("document")}
              variant="outline"
              className="flex flex-col items-center p-3 h-auto flex-1"
            >
              <PiFile className="h-6 w-6 mb-1" />
              <span className="text-xs">File</span>
            </Button>
            <Button
              onClick={() => handleFileSelect("image")}
              variant="outline"
              className="flex flex-col items-center p-3 h-auto flex-1"
            >
              <PiImage className="h-6 w-6 mb-1" />
              <span className="text-xs">Photo</span>
            </Button>
            <Button
              onClick={() => handleFileSelect("video")}
              variant="outline"
              className="flex flex-col items-center p-3 h-auto flex-1"
            >
              <PiFilmStrip className="h-6 w-6 mb-1" />
              <span className="text-xs">Video</span>
            </Button>
          </div>
        )}

        {selectedAttachments.length > 0 && (
          <div className="px-4 py-2 border-t dark:border-[#888] flex items-center gap-2 flex-wrap">
            {selectedAttachments.map((attachment) => (
              <div
                key={attachment.id}
                className="relative border rounded-md p-1 flex items-center gap-2"
              >
                {attachment.type === "image" && <PiImage className="h-4 w-4" />}
                {attachment.type === "video" && (
                  <PiFilmStrip className="h-4 w-4" />
                )}
                {attachment.type === "document" && (
                  <PiFile className="h-4 w-4" />
                )}
                <span className="text-sm mr-6 truncate max-w-32">
                  {attachment.name}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 p-0 absolute right-1"
                  onClick={() => removeAttachment(attachment.id)}
                >
                  <PiX className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        )}

        <div className="p-2 mx-4 md:mx-0 mb-4 rounded-xl border dark:border-[#888]">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Button
              size={"icon"}
              variant={"ghost"}
              type="button"
              onClick={toggleMediaSelector}
            >
              <PiPlus />
            </Button>
            <input
              ref={inputRef}
              value={input}
              onChange={handleInputChange}
              placeholder="Type your message..."
              className="flex-grow p-2 outline-none rounded-md text-[16px]"
            />
            <Button
              type="submit"
              size={"icon"}
              disabled={inputLength === 0 && selectedAttachments.length === 0}
            >
              <PiPaperPlaneRight />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
