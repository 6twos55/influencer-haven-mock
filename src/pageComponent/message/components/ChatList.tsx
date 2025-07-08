import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMediaQuery } from "react-responsive";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import apiRequest from "../../../../utils/apiRequest";
import { MessageChatList } from "../../../../utils/type";
// import { IoPersonSharp } from "react-icons/io5";
import {
  PiCheck,
  PiChecksBold,
  PiImage,
  PiMicrophone,
  PiVideoCamera,
  PiFileText,
} from "react-icons/pi";
import { ChatListSkeleton } from "@/modules/Loading";
import AvatarComp from "@/modules/AvatarComp";
import { useToast } from "@/hooks/use-toast";

interface ChatListProps {
  onSelectChat: (
    chatId: string,
    id: string,
    avatar: string,
    firstname: string,
    lastname: string,
    isActive: boolean
  ) => void;
  conversationId: string | null;
}

const ChatList: React.FC<ChatListProps> = ({
  onSelectChat,
  conversationId,
}) => {
  const [chatList, setChatList] = useState<MessageChatList[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const router = useRouter();
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const { toast } = useToast();

  console.log("ChatList rendered");

  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => {
      clearTimeout(timerId);
    };
  }, [searchQuery]);

  const fetchChatList = async () => {
    try {
      const response = await apiRequest("GET", "/message/get-message");
      setChatList(response?.data.results);
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to fetch chat list.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const initializeData = async () => {
    await Promise.all([fetchChatList()]);
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      initializeData();
    }
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (conversationId && chatList.length > 0) {
      const chat = chatList.find(
        (chat) => chat.conversationId === conversationId
      );
      if (chat) {
        onSelectChat(
          chat.conversationId,
          chat.participants[0]?._id,
          chat.participants[0]?.avatar || "",
          chat.participants[0]?.profile.firstname ?? "",
          chat.participants[0]?.profile.lastname ?? "",
          chat.participants[0]?.isActive || false
        );
      }
    }
  }, [conversationId, chatList, onSelectChat]);

  const getMessagePreview = (lastMessage: MessageChatList["lastMessage"]) => {
    if (lastMessage.message) {
      return lastMessage.message;
    }

    if (
      lastMessage.includeVideo ||
      lastMessage.includeAudio ||
      lastMessage.includeFile ||
      lastMessage.includeImage
    ) {
      return lastMessage.lastSender
        ? ": You sent an attachment"
        : "Sent an attachment";
    }

    return "Start a message";
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  const filteredChatList = chatList.filter((chat) => {
    const participant = chat.participants[0];
    const fullName = `${participant?.profile.firstname ?? ""} ${
      participant?.profile.lastname ?? ""
    }`.toLowerCase();

    const lastMessage = (chat.lastMessage.message || "").toLowerCase();
    const query = debouncedQuery.toLowerCase();
    return fullName.includes(query) || lastMessage.includes(query);
  });

  const handleChatClick = (chat: MessageChatList) => {
    const { conversationId, participants } = chat;
    const participant = participants[0];

    onSelectChat(
      conversationId,
      participant?._id,
      participant?.avatar || "",
      participant?.profile.firstname ?? "",
      participant?.profile.lastname ?? "",
      participant?.isActive || false
    );

    if (isMobile) {
      router.push(`/message?conversationId=${conversationId}`);
    }
  };

  return (
    <div className="h-full px-4 md:px-0 flex flex-col">
      <div className="flex-shrink-0">
        <h2 className="text-xl font-bold py-2">Messages</h2>
        <div className="flex gap-2 items-center mb-3">
          <input
            type="text"
            placeholder="Search here..."
            className="w-full outline-none text-[16px] bg-gray-100 dark:bg-[#494949a9] px-3 py-2 rounded-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="border-b dark:border-[#888] my-2"></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <ChatListSkeleton />
        ) : (
          filteredChatList.map((chat, index) => (
            <div
              key={index}
              className="flex gap-3 items-start p-2 mb-4 md:mb-3 lg:mb-4 hover:bg-gray-100 dark:hover:bg-[#000000a9] rounded-lg cursor-pointer"
              onClick={() => handleChatClick(chat)}
            >
              <AvatarComp
                avatar={chat.participants[0]?.avatar || ""}
                isActive={chat.participants[0]?.isActive}
                className="h-12 w-12 flex-shrink-0"
              />
              <div className="flex-grow">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold line-clamp-1">
                    {chat.participants[0]?.profile.firstname}{" "}
                    {chat.participants[0]?.profile.lastname}
                  </h3>
                  <span className="text-[#888] text-[13px] flex-shrink-0">
                    {formatTime(chat.updatedAt)}
                  </span>
                </div>
                <div className="flex justify-between items-start mt-1">
                  <div className="flex items-center gap-1 text-[13px] text-gray-600 dark:text-gray-300">
                    {chat.lastMessage.lastSender && (
                      <>
                        {chat.lastMessage.unread ? (
                          <PiChecksBold className="min-h-3 min-w-3 text-gray-400" />
                        ) : (
                          <PiCheck className="min-h-3 min-w-3 text-gray-400" />
                        )}
                      </>
                    )}
                    {chat.lastMessage.includeImage && (
                      <PiImage className="w-3.5 h-3.5" />
                    )}
                    {chat.lastMessage.includeVideo && (
                      <PiVideoCamera className="w-4 h-4" />
                    )}
                    {chat.lastMessage.includeAudio && (
                      <PiMicrophone className="w-3.5 h-3.5" />
                    )}
                    {chat.lastMessage.includeFile && (
                      <PiFileText className="w-3.5 h-3.5" />
                    )}
                    <p className="text-[13px] line-clamp-1">
                      {getMessagePreview(chat.lastMessage)}
                    </p>
                  </div>
                  {chat.lastMessage.unreadCount > 0 && (
                    <p className="text-[12px] text-white h-5 w-fit px-1.5 rounded-full bg-primary flex-shrink-0">
                      {chat.lastMessage.unreadCount}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ChatList;
