"use client";
import ScrollView, { ScrollViewHandle } from "@/components/pages/chat/ScrollView/ScrollView";
import { MessageItem } from "../MessageItem/MessageItem";
import { useSocket } from "@/components/providers/SocketProvider";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useProfile } from "@/components/providers/ProfileProvider";
import { ES2CMessageEvent } from "@/sockets/enums/message-event.enum";
import { useAppendMessage, useGetMesssagesByConversationId } from "@/lib/queries/message";
import { EC2SConversationEvent } from "@/sockets/enums/conversation-event.enum";
import { IMessage } from "@/lib/types/message";
import { ISocketResponse } from "@/lib/types/socket";
import { Composer } from "../Composer";
import { ChevronDown } from "lucide-react";
import { useUpdateLastReadSeqPerUserByConversationId } from "@/lib/queries/conversation";
import { Loading } from "@/components/shared/Loading";
import { useConversation } from "@/components/providers/ConversationProvider";
import { EConversationStatus } from "@/lib/types/conversations";

export const MessageList = () => {
  const { socket, isConnected } = useSocket();
  const { senderType, profile } = useProfile();
  const scrollViewRef = useRef<ScrollViewHandle>(null);
  const [newMessageCount, setNewMessageCount] = useState(0);
  const { conversation } = useConversation();
  const isShowComposer = conversation.status === EConversationStatus.PROCESSING;

  const {
    data,
    fetchNextPage,
    fetchPreviousPage,
    isLoading: isLoadingMessages,
    hasNextPage,
    hasPreviousPage,
    isFetchingNextPage,
    isFetchingPreviousPage,
  } = useGetMesssagesByConversationId(conversation._id, senderType);

  const messages = useMemo(() => {
    const messages = data?.pages?.flatMap((page) => page.items) || [];
    return messages;
  }, [data]);

  const handleScrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (!scrollViewRef.current) return;
      scrollViewRef.current.scrollToBottom();
      // Reset số lượng tin nhắn mới khi scroll xuống
      setNewMessageCount(0);
    });
  }, []);

  const appendMessage = useAppendMessage();
  const handleRecvMessageCreated = useCallback(
    (payload: ISocketResponse<IMessage>) => {
      const isFromOtherUser = payload.data.sender._id !== profile._id;

      if (isFromOtherUser) {
        const isNearBottom = scrollViewRef.current?.isNearBottom();
        appendMessage(payload);

        if (isNearBottom) {
          // Đợi message được render xong mới scroll
          requestAnimationFrame(() => {
            handleScrollToBottom();
          });
        } else {
          // Nếu user không ở gần bottom, tăng số lượng tin nhắn mới
          setNewMessageCount((prev) => prev + 1);
        }
      } else {
        appendMessage(payload);
      }
    },
    [appendMessage, handleScrollToBottom, profile._id],
  );

  const updateLastReadSeqPerUserByConversationId = useUpdateLastReadSeqPerUserByConversationId();
  const handleRecvMessageRead = useCallback(
    (payload: ISocketResponse<{ conversationId: string; senderId: string; seq: number }>) => {
      updateLastReadSeqPerUserByConversationId(payload.data.conversationId, payload.data.senderId, payload.data.seq);
    },
    [updateLastReadSeqPerUserByConversationId],
  );

  useEffect(() => {
    if (!socket || !isConnected) return;
    socket.emit(EC2SConversationEvent.CONVERSATION_JOIN_ROOM, {
      conversationId: conversation._id,
    });

    socket.on(ES2CMessageEvent.RECV_MESSAGE_CREATED, handleRecvMessageCreated);
    socket.on(ES2CMessageEvent.RECV_MESSAGE_READ, handleRecvMessageRead);
    return () => {
      socket.off(ES2CMessageEvent.RECV_MESSAGE_CREATED, handleRecvMessageCreated);
      socket.off(ES2CMessageEvent.RECV_MESSAGE_READ, handleRecvMessageRead);
    };
  }, [socket, isConnected, conversation._id, handleRecvMessageCreated, handleRecvMessageRead]);

  if (isLoadingMessages) {
    return <Loading />;
  }

  return (
    <div className="flex h-full w-full flex-col">
      <div className="relative flex-1 overflow-hidden">
        <ScrollView
          className="space-y-2 px-4 py-4"
          ref={scrollViewRef}
          onLoadPrev={async () => {
            // Vì đây là danh sách tin nhắn được hiển thị ngược lại
            // Nên khi cuộn lên gần đỉnh thì phải gọi lấy trang tiếp theo
            console.log("fetchPreviousPage");
            await fetchPreviousPage();
          }}
          onLoadNext={async () => {
            // Khi nào tìm kiếm tin nhắn và người dùng cuộn xuống thì phải lấy trang trước
            console.log("fetchNextPage");
            await fetchNextPage();
          }}
          hasPrev={!!hasPreviousPage}
          hasNext={!!hasNextPage}
          isLoadingPrev={!!isFetchingPreviousPage}
          isLoadingNext={!!isFetchingNextPage}
          threshold={20}
          preserveScrollOnPrepend
          showScrollToBottomButton={newMessageCount === 0}
          autoScrollToBottomWhenFirstChildren={true}
          revert={true}
        >
          {messages.map((message, idx) => {
            const prev = messages[idx + 1];
            const next = messages[idx - 1];
            const isFirstInGroup = !prev || prev.sender._id !== message.sender._id;
            const isLastInGroup = !next || next.sender._id !== message.sender._id;
            return (
              <MessageItem
                key={message._id}
                message={message}
                isFirstInGroup={isFirstInGroup}
                isLastInGroup={isLastInGroup}
              />
            );
          })}
        </ScrollView>

        {/* Button thông báo tin nhắn mới */}
        {newMessageCount > 0 && (
          <div className="absolute bottom-[10px] left-1/2 z-10 -translate-x-1/2 transform">
            <button
              onClick={handleScrollToBottom}
              className="flex items-center gap-2 rounded-full bg-blue-500 px-4 py-2 text-white shadow-lg transition-colors hover:bg-blue-600"
            >
              <ChevronDown className="h-4 w-4" />
              <span>{newMessageCount} tin nhắn mới</span>
            </button>
          </div>
        )}
      </div>
      {isShowComposer && (
        <div className="flex-shrink-0">
          <Composer conversationId={conversation._id} onSendMessage={handleScrollToBottom} />
        </div>
      )}
    </div>
  );
};
