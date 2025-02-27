"use client";

import React, { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  PiDotsThreeBold,
  PiPaperPlaneRight,
  PiPlus,
  PiX,
  PiFile,
  PiImage,
  PiFilmStrip,
} from "react-icons/pi";

interface Message {
  id: string;
  content: string;
  sender: "me" | "other";
  timestamp: Date;
  attachments?: Attachment[];
}

interface Attachment {
  id: string;
  type: "image" | "video" | "document";
  name: string;
  file: File;
  previewUrl?: string;
}

interface ChatWindowProps {
  selectedChat: string | null;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ selectedChat }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hey, how are you?",
      sender: "other",
      timestamp: new Date(2023, 5, 1, 14, 30),
    },
    {
      id: "2",
      content: "I'm good, thanks! How about you?",
      sender: "me",
      timestamp: new Date(2023, 5, 1, 14, 32),
    },
    {
      id: "3",
      content: "Doing well. Did you finish the project?",
      sender: "other",
      timestamp: new Date(2023, 5, 1, 14, 35),
    },
    {
      id: "4",
      content: "Yes, I just submitted it. How about yours?",
      sender: "me",
      timestamp: new Date(2023, 5, 1, 14, 37),
    },
  ]);
  const [input, setInput] = useState("");
  const [showMediaSelector, setShowMediaSelector] = useState(false);
  const [selectedAttachments, setSelectedAttachments] = useState<Attachment[]>(
    []
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const inputLength = input.trim().length;

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim() || selectedAttachments.length > 0) {
      const newMessage: Message = {
        id: Date.now().toString(),
        content: input.trim(),
        sender: "me",
        timestamp: new Date(),
        attachments:
          selectedAttachments.length > 0 ? [...selectedAttachments] : undefined,
      };
      setMessages([...messages, newMessage]);
      setInput("");
      setSelectedAttachments([]);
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
      if (type === "image") {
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

  if (!selectedChat) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        Select a chat to start messaging
      </div>
    );
  }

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

      {/* Desktop header - hidden on mobile since we have a header in MobileChat */}
      <div className="md:flex hidden items-center justify-between p-4 border-b dark:border-[#888]">
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage
              className="object-cover"
              src={
                "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              }
            />
            <AvatarFallback>Y</AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-bold">Adam Bitcoin</h2>
        </div>

        <Button variant="ghost" size="icon">
          <PiDotsThreeBold className="h-6 w-6" />
        </Button>
      </div>

      {/* This is the scrollable messages area */}
      <div className="flex-1 overflow-y-auto py-4 px-2">
        {messages.map((m) => {
          return (
            <div
              key={m.id}
              className={`flex mb-2 ${
                m.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-end max-w-[70%] ${
                  m.sender === "me" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <Avatar className="h-5 w-5 md:h-6 md:w-6 mx-2">
                  <AvatarImage
                    className="object-cover"
                    src={`https://api.dicebear.com/6.x/initials/svg?seed=${
                      m.sender === "me" ? "You" : "Other"
                    }`}
                  />
                  <AvatarFallback>
                    {m.sender === "me" ? "Y" : "O"}
                  </AvatarFallback>
                </Avatar>
                <div
                  className={`flex flex-col ${
                    m.sender === "me" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`p-2 px-4 ${
                      m.sender === "me"
                        ? "bg-primary text-white rounded-tl-lg rounded-bl-lg rounded-tr-lg"
                        : "bg-gray-200 dark:text-[#000] dark:bg-[#cbcbcb] rounded-tr-lg rounded-br-lg rounded-tl-lg"
                    }`}
                  >
                    {m.attachments && m.attachments.length > 0 && (
                      <div className="mb-2 flex flex-wrap gap-2">
                        {m.attachments.map((attachment) => (
                          <div key={attachment.id} className="relative">
                            {attachment.type === "image" && (
                              <img
                                src={
                                  attachment.previewUrl ||
                                  "/api/placeholder/80/80"
                                }
                                alt="Image"
                                className="max-w-[40%] min-w-full h-[15rem] object-cover rounded-md"
                              />
                            )}
                            {attachment.type === "video" && (
                              <div className="max-w-[40%] min-w-full h-[15rem] bg-gray-700 rounded-md flex items-center justify-center">
                                <PiFilmStrip className="text-white h-full w-full" />
                              </div>
                            )}
                            {attachment.type === "document" && (
                              <div className="max-w-[40%] min-w-full h-[15rem] bg-gray-200 rounded-md flex items-center justify-center">
                                <PiFile className="text-gray-700 h-full w-full" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    {m.content}
                  </div>
                  <span className="text-xs text-gray-500 mt-1">
                    {m.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} /> {/* Reference for auto-scrolling */}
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
