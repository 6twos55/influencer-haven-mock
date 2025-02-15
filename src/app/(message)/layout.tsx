"use client";

import React from "react";
import { useMediaQuery } from "react-responsive";
import Navbar from "@/modules/home/Navbar";
import {
  ChatProvider,
  useChatContext,
} from "@/components/provider/ChatContext";

const LayoutContent: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const { isChatOpen, selectedChat } = useChatContext();

  const shouldHideNav = isMobile && isChatOpen && selectedChat !== null;

  return (
    <div>
      {!shouldHideNav && <Navbar />}
      <main>{children}</main>
    </div>
  );
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ChatProvider>
      <LayoutContent>{children}</LayoutContent>
    </ChatProvider>
  );
}
