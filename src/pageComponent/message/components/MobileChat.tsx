"use client";

import React from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PiDotsThreeBold } from "react-icons/pi";

interface MobileChatProps {
  selectedChat: string | null;
  setSelectedChat: (chatId: string | null) => void;
}

const MobileChat: React.FC<MobileChatProps> = ({
  selectedChat,
  setSelectedChat,
}) => {
  if (selectedChat) {
    return (
      <div className="h-screen flex flex-col overflow-hidden">
        <div className="p-4 border-b dark:border-[#888] flex items-center justify-between bg-background z-10">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSelectedChat(null)}
              className="md:hidden"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <Avatar className="h-8 w-8">
              <AvatarImage
                className="object-cover"
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              />
              <AvatarFallback>Y</AvatarFallback>
            </Avatar>
            <h2 className="text-lg font-semibold">Adam Bitcoin</h2>
          </div>

          <Button variant="ghost" size="icon">
            <PiDotsThreeBold className="h-6 w-6" />
          </Button>
        </div>

        <div className="flex-1 overflow-hidden">
          <ChatWindow selectedChat={selectedChat} />
        </div>
      </div>
    );
  }

  return <ChatList onSelectChat={setSelectedChat} />;
};

export default MobileChat;
