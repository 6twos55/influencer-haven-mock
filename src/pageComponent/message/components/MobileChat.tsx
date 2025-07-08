"use client";

import React, { useState } from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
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
import { RiDeleteBin6Line } from "react-icons/ri";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ConfirmPopUp from "@/modules/ConfirmPopUp";
import { useChatContext } from "@/components/provider/ChatContext";
import AvatarComp from "@/modules/AvatarComp";
import Link from "next/link";
import apiRequest from "../../../../utils/apiRequest";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { ChatListSkeleton } from "@/modules/Loading";

const MobileChat: React.FC<{ conversationId: string | null }> = ({
  conversationId,
}) => {
  const { selectedChat, selectedChatData, setSelectedChat } = useChatContext();
  const [isClearingChat, setIsClearingChat] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const handleGoBack = () => {
    router.push("/message");
  };

  const handleClearChat = async () => {
    if (!selectedChat) return;
    setIsClearingChat(true);
    try {
      const response = await apiRequest(
        "DELETE",
        `/message/delete-message/${selectedChat}`
      );

      if (response.success) {
        handleGoBack();
        toast({
          title: "Success",
          description: "Chat cleared successfully",
        });
      } else {
        toast({
          title: "Error",
          description: response.message || "Failed to clear chat",
          variant: "destructive",
        });
      }
    } catch (err) {
      toast({
        title: "Error",
        description: `Failed to clear chat: ${err}`,
        variant: "destructive",
      });
    } finally {
      setIsClearingChat(false);
    }
  };

  if (!conversationId) {
    return (
      <ChatList onSelectChat={setSelectedChat} conversationId={conversationId} />
    );
  }

  if (!selectedChatData || selectedChatData.conversationId !== conversationId) {
    return (
      <div className="p-4">
        <ChatListSkeleton />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center p-3 border-b dark:border-gray-700 bg-white dark:bg-gray-900 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleGoBack}
          className="md:hidden mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center flex-1 gap-2">
          <Link
            className="flex items-center gap-2 hover:underline"
            href={`/user/${selectedChatData?.id}`}
          >
            <AvatarComp
              className="h-9 w-9"
              avatar={selectedChatData?.avatar || ""}
              isActive={selectedChatData?.isActive}
            />
            <div>
              <h3 className="font-semibold">
                {selectedChatData.firstName} {selectedChatData.lastName}
              </h3>
            </div>
          </Link>

          {selectedChatData?.isActive && (
            <div className="text-[#1b7b0c] text-[10px]">Active</div>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <PiDotsThreeBold className="h-5 w-5" />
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

      <div className="flex-1 flex flex-col h-[calc(100vh-116px)] overflow-hidden">
        <ChatWindow
          chatId={selectedChat ?? ""}
          recipientId={selectedChatData.id}
          onClearChatSuccess={handleGoBack}
        />
      </div>
    </div>
  );
};

export default MobileChat;
