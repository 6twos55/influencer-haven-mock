"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import MobileChat from "./components/MobileChat";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import { useChatContext } from "@/components/provider/ChatContext";

const MessagingUI: React.FC = () => {
  const { selectedChat, setSelectedChat, setIsChatOpen } = useChatContext();
  const isMobile = useMediaQuery({ maxWidth: 767 });

  React.useEffect(() => {
    setIsChatOpen(true);
    return () => setIsChatOpen(false);
  }, [setIsChatOpen]);

  if (isMobile) {
    return (
      <MobileChat
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
      />
    );
  }

  return (
    <div className="flex md:gap-6 h-[89dvh] px-4 lg:px-8 xl:px-16">
      <div className="w-[30%]">
        <ChatList onSelectChat={setSelectedChat} />
      </div>
      <div className="border-r dark:border-[#888]"></div>
      <div className="w-[70%]">
        <ChatWindow selectedChat={selectedChat} />
      </div>
    </div>
  );
};

export default MessagingUI;
