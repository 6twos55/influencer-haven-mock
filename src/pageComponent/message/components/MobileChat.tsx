"use client";

import React, { useRef, useEffect } from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PiDotsThreeBold } from "react-icons/pi";
import { IoPersonSharp } from "react-icons/io5";
import { useChatContext } from "@/components/provider/ChatContext";

const MobileChat: React.FC = () => {
  const { selectedChat, selectedChatData, setSelectedChat } = useChatContext();

  if (selectedChat && selectedChatData) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex items-center p-3 border-b dark:border-gray-700 bg-white dark:bg-gray-900 z-10">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSelectedChat(null, null, null, null, null)}
            className="md:hidden"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center flex-1 ml-2">
            <Avatar className="h-9 w-9 mr-2">
              <AvatarImage
                className="object-cover"
                src={selectedChatData.avatar || ""}
              />
              <AvatarFallback className="bg-gray-200">
                <IoPersonSharp className="text-lg text-gray-400" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold">
                {selectedChatData.firstName} {selectedChatData.lastName}
              </h3>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <PiDotsThreeBold className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 flex flex-col h-[calc(100vh-116px)] overflow-hidden">
          <ChatWindow chatId={selectedChat} recipientId={selectedChatData.id} />
        </div>
      </div>
    );
  }

  return <ChatList onSelectChat={setSelectedChat} />;
};

export default MobileChat;
