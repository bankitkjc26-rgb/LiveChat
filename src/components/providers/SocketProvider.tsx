"use client";

import { BASE_SOCKET_URL } from "@/lib/constants/config";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useSession } from "./SessionProvider";

type SocketContextType = {
  socket: Socket | null;
  isConnected: boolean;
};

const SocketContext = createContext<SocketContextType | null>(null);

type Props = {
  children: React.ReactNode;
};

export const SocketProvider = ({ children }: Props) => {
  const { accessToken } = useSession();
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!accessToken || socketRef.current) {
      return;
    }

    socketRef.current = io(BASE_SOCKET_URL, {
      transports: ["websocket"],
      auth: {
        token: accessToken,
      },
    });

    socketRef.current.on("connect", () => {
      setIsConnected(true);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current.close();
      }
    };
  }, [accessToken]);

  return <SocketContext.Provider value={{ socket: socketRef.current, isConnected }}>{children}</SocketContext.Provider>;
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
};
