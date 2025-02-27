"use client";

import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { PiDotsThreeBold, PiPaperPlaneRight, PiPlus } from "react-icons/pi";

interface Message {
  id: string;
  content: string;
  sender: "me" | "other";
  timestamp: Date;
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

  const inputLength = input.trim().length;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        content: input.trim(),
        sender: "me",
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
      setInput("");
    }
  };

  if (!selectedChat) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        Select a chat to start messaging
      </div>
    );
  }

  const isSameMinute = (date1: Date, date2: Date) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate() &&
      date1.getHours() === date2.getHours() &&
      date1.getMinutes() === date2.getMinutes()
    );
  };

  const shouldShowAvatarAndTime = (
    currentMsg: Message,
    prevMsg: Message | null
  ) => {
    if (!prevMsg) return true;
    return !(
      isSameMinute(currentMsg.timestamp, prevMsg.timestamp) &&
      currentMsg.sender === prevMsg.sender
    );
  };

  const getMessageStyle = (
    currentMsg: Message,
    prevMsg: Message | null,
    nextMsg: Message | null
  ) => {
    const base =
      currentMsg.sender === "me" ? "bg-primary text-white" : "bg-gray-200";

    const sameAsPrev =
      prevMsg &&
      prevMsg.sender === currentMsg.sender &&
      isSameMinute(currentMsg.timestamp, prevMsg.timestamp);

    const sameAsNext =
      nextMsg &&
      nextMsg.sender === currentMsg.sender &&
      isSameMinute(currentMsg.timestamp, nextMsg.timestamp);

    if (currentMsg.sender === "me") {
      if (!sameAsPrev && !sameAsNext)
        return `${base} rounded-tl-lg rounded-bl-lg rounded-tr-lg`;
      if (!sameAsPrev && sameAsNext)
        return `${base} rounded-tl-lg rounded-bl-lg`;
      if (sameAsPrev && !sameAsNext)
        return `${base} rounded-tl-lg rounded-bl-lg rounded-br-lg`;
      return `${base} rounded-tl-lg rounded-bl-lg`;
    } else {
      if (!sameAsPrev && !sameAsNext)
        return `${base} rounded-tr-lg rounded-br-lg rounded-tl-lg`;
      if (!sameAsPrev && sameAsNext)
        return `${base} rounded-tr-lg rounded-br-lg`;
      if (sameAsPrev && !sameAsNext)
        return `${base} rounded-tr-lg rounded-br-lg rounded-bl-lg`;
      return `${base} rounded-tr-lg rounded-br-lg`;
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="md:flex hidden items-center justify-between p-4 border-b dark:border-[#888]">
        <div className="flex items-center gap-2 ">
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

      <div className="flex-1 overflow-y-scroll py-4 px-2">
        {messages.map((m, index) => {
          const prevMessage = index > 0 ? messages[index - 1] : null;
          const nextMessage =
            index < messages.length - 1 ? messages[index + 1] : null;
          const showAvatarAndTime = shouldShowAvatarAndTime(m, prevMessage);

          return (
            <div
              key={m.id}
              className={`flex mb-1 ${
                m.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`flex items-end max-w-[70%] ${
                  m.sender === "me" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {showAvatarAndTime && (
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
                )}
                {!showAvatarAndTime && <div className="w-12" />}
                <div
                  className={`flex flex-col ${
                    m.sender === "me" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`p-2 px-4 ${
                      m.sender != "me" && "dark:text-[#000] dark:bg-[#cbcbcb]"
                    } ${getMessageStyle(m, prevMessage, nextMessage)}`}
                  >
                    {m.content}
                  </div>
                  {showAvatarAndTime && (
                    <span className="text-xs text-gray-500 mt-1">
                      {m.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="p-2 mx-4 md:mx-0 rounded-xl border dark:border-[#888]">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          {inputLength <= 1 && (
            <Button size={"icon"} variant={"ghost"}>
              <PiPlus />
            </Button>
          )}
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Type your message..."
            className="flex-grow p-2 outline-none rounded-md text-[16px] "
          />
          <Button type="submit" size={"icon"} disabled={inputLength === 0}>
            <PiPaperPlaneRight />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
