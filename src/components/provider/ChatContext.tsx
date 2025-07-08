"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";

export interface SelectedChatData {
  id: string;
  conversationId: string;
  avatar: string;
  firstName: string;
  lastName: string;
  isActive?: boolean;
}

interface ChatContextType {
  isChatOpen: boolean;
  setIsChatOpen: (isOpen: boolean) => void;
  selectedChat: string | null;
  selectedChatData: SelectedChatData | null;
  setSelectedChat: (
    chatId: string | null,
    id: string | null,
    avatar: string | null,
    firstName: string | null,
    lastName: string | null,
    isActive?: boolean | null
  ) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedChat, setSelectedChatId] = useState<string | null>(null);
  const [selectedChatData, setSelectedChatData] =
    useState<SelectedChatData | null>(null);

  const setSelectedChat = useCallback(
    (
      chatId: string | null,
      id: string | null,
      avatar: string | null,
      firstName: string | null,
      lastName: string | null,
      isActive?: boolean | null
    ) => {
      setSelectedChatId(chatId);
      if (chatId && id && firstName && lastName) {
        setSelectedChatData({
          id,
          conversationId: chatId,
          avatar: avatar || "",
          firstName,
          lastName,
          isActive: isActive ?? undefined,
        });
      } else {
        setSelectedChatData(null);
      }
    },
    []
  );

  return (
    <ChatContext.Provider
      value={{
        isChatOpen,
        setIsChatOpen,
        selectedChat,
        selectedChatData,
        setSelectedChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
};
