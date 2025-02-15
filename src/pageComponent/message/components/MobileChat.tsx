'use client'

import React from 'react'
import ChatList from './ChatList'
import ChatWindow from './ChatWindow'
import { Button } from "@/components/ui/button"
import { ArrowLeft } from 'lucide-react'

interface MobileChatProps {
  selectedChat: string | null
  setSelectedChat: (chatId: string | null) => void
}

const MobileChat: React.FC<MobileChatProps> = ({ selectedChat, setSelectedChat }) => {
  if (selectedChat) {
    return (
      <div className="h-screen flex flex-col">
        <div className="p-4 border-b flex items-center">
          <Button variant="ghost" onClick={() => setSelectedChat(null)} className="mr-2">
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <h2 className="text-xl font-bold">Chat</h2>
        </div>
        <div className="flex-1">
          <ChatWindow selectedChat={selectedChat} />
        </div>
      </div>
    )
  }

  return <ChatList onSelectChat={setSelectedChat} />
}

export default MobileChat