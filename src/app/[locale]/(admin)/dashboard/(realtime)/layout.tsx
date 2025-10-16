"use client";

import { useSocket } from "@/components/providers/SocketProvider";
import { useUpdateConversation } from "@/lib/queries/conversation";
import { IConversation } from "@/lib/types/conversations";
import { ISocketResponse } from "@/lib/types/socket";
import { ES2CConversationEvent } from "@/sockets/enums/conversation-event.enum";
import { useEffect } from "react";

export default function RealtimeLayout({ children }: { children: React.ReactNode }) {
  const { socket, isConnected } = useSocket();
  const updateConversation = useUpdateConversation();

  useEffect(() => {
    if (!socket || !isConnected) return;

    const handleRecvConversationUpdated = (payload: ISocketResponse<IConversation>) => {
      updateConversation(payload.data);
    };

    console.log("LISTENING CONVERSATION EVENTs");
    socket.on(ES2CConversationEvent.RECV_CONVERSATION_UPDATED, handleRecvConversationUpdated);
    return () => {
      console.log("UNLISTENING CONVERSATION EVENTs");
      socket.off(ES2CConversationEvent.RECV_CONVERSATION_UPDATED, handleRecvConversationUpdated);
    };
  }, [socket, isConnected, updateConversation]);

  return children;
}
