import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import apiRequest from "../../../../utils/apiRequest";
import { MessageChatList } from "../../../../utils/type";
import { IoPersonSharp } from "react-icons/io5";
import {
  PiCheck,
  PiChecksBold,
  PiImage,
  PiMicrophone,
  PiVideoCamera,
  PiFileText,
} from "react-icons/pi";

interface ChatListProps {
  onSelectChat: (
    chatId: string,
    id: string,
    avatar: string,
    firstname: string,
    lastname: string
  ) => void;
}

const ChatList: React.FC<ChatListProps> = ({ onSelectChat }) => {
  const [chatList, setChatList] = useState<MessageChatList[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchChatList = async () => {
    try {
      const response = await apiRequest("GET", "/message/get-message");
      console.log(response?.data.results);
      setChatList(response?.data.results);
    } catch (err) {
      // setError("Failed to fetch chat list");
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
      return "Sent an attachment";
    }

    return "New message";
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  const ChatSkeleton = () => (
    <>
      {[1, 2, 3, 4, 5].map((index) => (
        <div
          key={index}
          className="flex mb-4 items-start justify-between p-2 rounded-lg"
        >
          <div className="flex items-center">
            <Skeleton className="h-12 w-12 rounded-full mr-4" />
            <div>
              <Skeleton className="h-4 w-32 mb-2" />
              <Skeleton className="h-3 w-40" />
            </div>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <Skeleton className="h-3 w-12" />
            {index % 2 === 0 && <Skeleton className="h-5 w-5 rounded-full" />}
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div className="h-full px-4 md:px-0 flex flex-col">
      <div className="flex-shrink-0">
        <h2 className="text-xl font-bold py-2">Messages</h2>
        <div className="flex gap-2 items-center mb-3">
          <input
            type="text"
            placeholder="Search here..."
            className="flex-1 outline-none text-[16px] bg-gray-100 dark:bg-[#494949a9] px-3 py-2 rounded-lg"
          />
        </div>
        <div className="border-b dark:border-[#888] my-2"></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <ChatSkeleton />
        ) : (
          chatList.map((chat, index) => (
            <div
              key={index}
              className="flex mb-4 items-start justify-between p-2 hover:bg-gray-100 dark:hover:bg-[#000000a9] rounded-lg cursor-pointer"
              onClick={() =>
                onSelectChat(
                  chat.conversationId,
                  chat.participants[0]?._id,
                  chat.participants[0]?.avatar || "",
                  chat.participants[0]?.profile.firstname ?? "",
                  chat.participants[0]?.profile.lastname ?? ""
                )
              }
            >
              <div className="flex items-center">
                <Avatar className="h-12 w-12 mr-4">
                  <AvatarImage
                    className="object-cover"
                    src={chat.participants[0]?.avatar || ""}
                  />
                  <AvatarFallback className="bg-gray-200">
                    <IoPersonSharp className="text-lg sm:text-xl text-gray-400" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold line-clamp-1">
                    {chat.participants[0]?.profile.firstname}{" "}
                    {chat.participants[0]?.profile.lastname}
                  </h3>
                  <div className="flex items-center gap-1 text-[13px] text-gray-600 dark:text-gray-300">
                    {chat.lastMessage.lastSender && (
                      <>
                        {chat.lastMessage.unread ? (
                          <PiChecksBold className="h-3 w-3 text-gray-400" />
                        ) : (
                          <PiCheck className="h-3 w-3 text-gray-400" />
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
                </div>
              </div>
              <div className="flex flex-col gap-1 items-end">
                <span className="text-[#888] text-[13px]">
                  {formatTime(chat.updatedAt)}
                </span>
                {chat.lastMessage.unreadCount > 0 && (
                  <p className="text-[12px] text-white h-5 w-fit px-1.5 rounded-full bg-primary">
                    {chat.lastMessage.unreadCount}
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ChatList;