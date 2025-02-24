"use client";

import { RootState } from "@/store";
import React, {
  useEffect,
  useState,
  ReactNode,
  useContext,
  createContext,
} from "react";
import { useSelector } from "react-redux";
import { getSocketUrl } from "../../utils/geturl";

type messageContextType = {
  role: string;
  messageId: string;
  time: string;
  content: string;
  unread: boolean;
};

interface Message {
  conversationId: string;
  type: string;
  from: string;
  message: messageContextType;
}

interface webSocketContextType {
  ws: WebSocket | null;
  message: Message | null;
  setMessage: (message: Message) => void;
}

const webSocketContext = createContext<webSocketContextType>({
  ws: null,
  message: null,
  setMessage: () => {},
});

export const useWebSocket = () => useContext(webSocketContext);

export const WebSocketProvider = ({ children }: { children: ReactNode }) => {
  const userToken = useSelector((state: RootState) => state.userToken);

  const [ws, setWs] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState<Message | null>(null);

  const socketLink = `${process.env.NEXT_PUBLIC_SOCKET_ORIGIN}`;

  useEffect(() => {
    if (userToken.isAuthenticated === true) {
      if (userToken.token) {
        const protocol = window.location.protocol === "https:" ? "wss" : "ws";
        const socket = new WebSocket(`${protocol}://${socketLink}`);
        socket.onopen = () => {
          const message = {
            type: "auth",
            token: userToken.token,
          };

          socket.send(JSON.stringify(message));
        };

        socket.onmessage = (event) => {
          const data = JSON.parse(event.data);

          if (data.type === "connection-id") {
            setWs(socket);
          }

          if (data.type === "message") {
            setMessage(data);
          }
        };

        socket.onclose = () => {};

        setWs(socket);
      }
    }

    if (userToken.isAuthenticated === false) {
      if (ws) {
        console.log("Disconnecting WebSocket");
        ws.close();
        setWs(null);
      }
    }

    return () => {
      if (ws && ws.readyState === WebSocket.OPEN) {
        console.log("Cleanup: Closing WebSocket");
        ws.close();
        setWs(null);
      }
    };
  }, [userToken]);

  return (
    <webSocketContext.Provider value={{ ws, message, setMessage }}>
      {children}
    </webSocketContext.Provider>
  );
};
