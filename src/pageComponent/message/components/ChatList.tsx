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
      name: "Bob gideon johnson ",
      lastMessage: "How are you? i wanted to ask if you will be available for a meeting today boss",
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
    {
      id: "4",
      name: "Alice",
      lastMessage: "Hey there!",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "5",
      name: "Bob",
      lastMessage: "How are you?",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "6",
      name: "Charlie",
      lastMessage: "See you later!",
      timeStamp: "3:09PM",
      chatCount: 2000,
    },
    {
      id: "7",
      name: "Alice",
      lastMessage: "Hey there!",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "8",
      name: "Bob",
      lastMessage: "How are you?",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "9",
      name: "Charlie",
      lastMessage: "See you later!",
      timeStamp: "3:09PM",
      chatCount: 2000,
    },
    {
      id: "10",
      name: "Alice",
      lastMessage: "Hey there!",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "11",
      name: "Bob",
      lastMessage: "How are you?",
      timeStamp: "3:09PM",
      chatCount: 2,
    },
    {
      id: "12",
      name: "Charlie",
      lastMessage: "See you later!",
      timeStamp: "3:09PM",
      chatCount: 2000,
    },
  ]);

  return (
    <div className="h-full px-4 md:px-0 flex flex-col">
      <div className="flex-shrink-0">
        <h2 className="text-xl font-bold py-2">Messages</h2>
        <div className="flex gap-2 items-center mb-3">
          <input
            type="text"
            placeholder="Search here..."
            className="flex-1 outline-none text-[16px] bg-gray-100 dark:bg-[#000000a9] px-3 py-2 rounded-lg"
          />
        </div>
        <div className="border-b dark:border-[#888] my-2"></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="flex mb-4 items-start justify-between p-2 hover:bg-gray-100 dark:hover:bg-[#000000a9] rounded-lg cursor-pointer"
            onClick={() => onSelectChat(chat.id)}
          >
            <div className="flex item-center">
              <Avatar className="h-12 w-12 mr-4">
                <AvatarImage
                  className="object-cover"
                  src={
                    "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  }
                />
                <AvatarFallback>{chat.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold line-clamp-1">{chat.name}</h3>
                <p className="text-[13px] line-clamp-1">{chat.lastMessage}</p>
              </div>
            </div>
            <div className="flex flex-col gap-1 items-end">
              <span className="text-[#888] text-[13px]">{chat.timeStamp}</span>
              <p className="text-[12px] text-white h-5 w-fit px-1.5 rounded-full bg-primary">
                {chat.chatCount}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
