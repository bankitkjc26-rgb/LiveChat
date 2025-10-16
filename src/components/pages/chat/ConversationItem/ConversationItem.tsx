import { IConversation } from "@/lib/types/conversations";
import { Avatar } from "@/components/shared/Avatar";
import { formatMessageCreatedAt, formatMessageDisplay, cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { useProfile } from "@/components/providers/ProfileProvider";

type Props = {
  conversation: IConversation;
};

export const ConversationItem = ({ conversation }: Props) => {
  const { visitor, lastMessage, agent, _id: conversationId } = conversation;
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile } = useProfile();

  // Lấy số tin nhắn chưa đọc
  const unreadCount = useMemo(() => {
    const lastReadSeq = conversation.lastReadSeqPerUser[profile._id] || 0;
    return conversation.lastMessageSeq ? conversation.lastMessageSeq - lastReadSeq : 0;
  }, [conversation, profile._id]);

  // Kiểm tra xem item có đang active không
  const currentConversationId = searchParams.get("conversationId");
  const isActive = currentConversationId === conversationId;

  // Handler khi click vào conversation item
  const handleClick = () => {
    const params = new URLSearchParams(searchParams);
    params.set("conversationId", conversationId);
    router.push(`?${params.toString()}`);
  };

  return (
    <div
      className={cn(
        "flex cursor-pointer items-center space-x-3 border-b border-gray-100 p-4 transition-colors",
        isActive ? "bg-primary/10" : "hover:bg-gray-50",
      )}
      onClick={handleClick}
    >
      {/* Avatar Visitor */}
      <Avatar fullName={visitor.fullName} avatarUrl={visitor.avatarUrl} size="md" className="flex-shrink-0" />

      {/* Thông tin bên phải */}
      <div className="min-w-0 flex-1">
        {/* Dòng 1: Tên visitor và số tin nhắn chưa đọc */}
        <div className="mb-1 flex items-center justify-between">
          <h3 className={cn("truncate font-medium", isActive ? "text-primary" : "text-gray-900")}>
            {visitor.fullName || visitor.username || "Khách hàng chưa có thông tin"}
          </h3>
          {unreadCount > 0 && !isActive && (
            <span
              className={cn(
                "ml-2 flex items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white",
                "h-5 min-w-[20px] px-1.5",
              )}
            >
              {unreadCount > 5 ? "5+" : unreadCount}
            </span>
          )}
        </div>

        {/* Dòng 2: Tin nhắn cuối và thời gian */}
        <div className="flex items-center justify-between">
          <p className="flex-1 truncate text-sm text-gray-600">{formatMessageDisplay(lastMessage)}</p>
          {lastMessage && (
            <span className="ml-2 flex-shrink-0 text-xs text-gray-400">
              {formatMessageCreatedAt(lastMessage.createdAt)}
            </span>
          )}
        </div>

        {/* Dòng 3: Thông tin agent (chỉ hiển thị khi có agent) */}
        {agent && (
          <div className="mt-1 flex items-center">
            <span className="text-xs text-gray-500">
              Được tiếp nhận bởi: <span className="font-medium text-gray-700">{agent.fullName}</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
