import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Chat {
  id: string;
  name: string;
  lastMessage: string;
  timeStamp: string;
  chatCount: number;
}

interface ChatListProps {
  onSelectChat: (chatId: string) => void;
}

const ChatList: React.FC<ChatListProps> = ({ onSelectChat }) => {
  const [chats] = useState<Chat[]>([
    {
      id: "1",
      name: "Alice",
      lastMessage: "Hey there!",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "2",
      name: "Bob",
      lastMessage: "How are you?",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "3",
      name: "Charlie",
      lastMessage: "See you later!",
      timeStamp: "3:09PM",
      chatCount: 2000,
    },
  ]);

  return (
    <div className="h-full overflow-y-auto">
      <h2 className="text-xl font-bold p-4">Messages</h2>
      {chats.map((chat) => (
        <div
          key={chat.id}
          className="flex items-start justify-between p-4 hover:bg-gray-100 cursor-pointer"
          onClick={() => onSelectChat(chat.id)}
        >
          <div className="flex item-center ">
            <Avatar className="h-12 w-12 mr-4">
              <AvatarImage
                src={`https://api.dicebear.com/6.x/initials/svg?seed=${chat.name}`}
              />
              <AvatarFallback>{chat.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold line-clamp-1">{chat.name}</h3>
              <p className="text-sm line-clamp-1">{chat.lastMessage}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[#888] text-[13px]">{chat.timeStamp}</span>
            <p className="text-sm text-white h-5 w-fit px-2  rounded-full bg-primary ">
              {chat.chatCount}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatList;
