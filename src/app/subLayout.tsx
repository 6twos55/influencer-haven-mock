"use client";

import { useWebSocket } from "@/context/socketContext";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect } from "react";

export default function SubLayout({ children }: { children: React.ReactNode }) {
  const { message } = useWebSocket();
  const { toast } = useToast();

  useEffect(() => {
    const checkNotificationPermission = async () => {
      if (!("Notification" in window)) {
        toast({
          title: "Notifications not supported",
          description: "Your browser doesn't support notifications",
          variant: "destructive",
        });
        return;
      }

      const currentPermission = Notification.permission;
      if (currentPermission === "granted") {
        // toast({
        //   title: "Notifications enabled",
        //   description: "You will now receive notifications for new messages.",
        // });
      } else if (currentPermission === "denied") {
        toast({
          title: "Notifications blocked",
          description: "Please enable notifications in your browser settings",
          variant: "destructive",
        });
      } else {
        const permission = await Notification.requestPermission();
        if (permission === "granted") {
          toast({
            title: "Notifications enabled",
            description: "You will now receive notifications for new messages.",
          });
        }
      }
    };

    checkNotificationPermission();
  }, [toast]);

  useEffect(() => {
    if (message) {
      try {
        const newMessageData = message;
        const messageData = {
          conversationId: newMessageData.conversationId,
          type: newMessageData.type || "Message",
          from: newMessageData.from || "Unknown",
          message: {
            content:
              typeof newMessageData.message === "string"
                ? newMessageData.message
                : newMessageData.message?.content || "New message received",
          },
        };

        console.log("Notification data:", messageData);

        if (Notification.permission === "granted" && !document.hasFocus()) {
          const notification = new Notification(`${messageData.type} from ${messageData.from}`, {
            body: `${messageData.message.content.slice(0, 10)}...`,
            icon: "/favicon.ico",
            tag: messageData.conversationId,
          });

          notification.onclick = () => {
            window.focus();
            notification.close();
          };
        }
      } catch (error) {
        console.error("Error showing notification:", error);
      }
    }
  }, [message]);
  return (
    <main>
      <div>{children}</div>
    </main>
  );
}
