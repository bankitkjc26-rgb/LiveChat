"use client";
import { MessageList } from "@/components/pages/chat/MessageList/MessageList";
import { useSocket } from "@/components/providers/SocketProvider";
import { useUpdateConversationForVisitor } from "@/lib/queries/conversation";
import { ES2CConversationEvent } from "@/sockets/enums/conversation-event.enum";
import { IConversation } from "@/lib/types/conversations";
import { ISocketResponse } from "@/lib/types/socket";
import { useEffect } from "react";

export default function WidgetChatPage() {
  const { socket, isConnected } = useSocket();
  const updateConversation = useUpdateConversationForVisitor();

  useEffect(() => {
    if (!socket || !isConnected) return;

    const handleRecvConversationUpdated = (payload: ISocketResponse<IConversation>) => {
      updateConversation(payload.data);
    };

    socket.on(ES2CConversationEvent.RECV_CONVERSATION_UPDATED, handleRecvConversationUpdated);
    return () => {
      socket.off(ES2CConversationEvent.RECV_CONVERSATION_UPDATED, handleRecvConversationUpdated);
    };
  }, [socket, isConnected, updateConversation]);

  return <MessageList />;
}
