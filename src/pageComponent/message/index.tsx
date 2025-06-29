"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import MobileChat from "./components/MobileChat";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import { useChatContext } from "@/components/provider/ChatContext";
import { PiChatsFill } from "react-icons/pi";

const MessagingUI: React.FC = () => {
  const { selectedChat, selectedChatData, setIsChatOpen, setSelectedChat } =
    useChatContext();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  React.useEffect(() => {
    setIsChatOpen(true);
    return () => setIsChatOpen(false);
  }, [setIsChatOpen]);

  if (isMobile) {
    return (
      <div className="h-screen flex flex-col">
        <MobileChat />
      </div>
    );
  }

  return (
    <div className="flex h-[90.4vh] lg:h-[87.4dvh] md:gap-6 px-4 lg:px-8 xl:px-16">
      <div className="w-[30%] overflow-hidden">
        <ChatList onSelectChat={setSelectedChat} />
      </div>
      <div className="border-r dark:border-[#888]"></div>
      <div className="w-[70%] flex flex-col overflow-hidden">
        {selectedChat ? (
          <div className="h-full flex flex-col">
            <ChatWindow
              chatId={selectedChat}
              recipientId={selectedChatData?.id || ""}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full">
            <PiChatsFill size={30} />
            <p className="text-gray-500">
              Select a conversation to start messaging
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagingUI;
