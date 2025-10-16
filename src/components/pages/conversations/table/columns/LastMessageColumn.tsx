"use client";

import { Row } from "@tanstack/react-table";
import { IConversation } from "@/lib/types/conversations";
import { formatMessageDisplay } from "@/lib/utils";

interface LastMessageColumnProps {
  row: Row<IConversation>;
}

export const LastMessageColumn = ({ row }: LastMessageColumnProps) => {
  const conversation = row.original;
  const lastMessage = formatMessageDisplay(conversation.lastMessage);
  const createdAt = conversation.lastMessage?.createdAt;

  return (
    <div className="min-w-0">
      <div className="truncate text-sm text-gray-900" title={lastMessage}>
        {lastMessage}
      </div>
      {createdAt && (
        <div className="mt-1 truncate text-xs text-gray-500" title={new Date(createdAt).toLocaleString("vi-VN")}>
          {new Date(createdAt).toLocaleString("vi-VN")}
        </div>
      )}
    </div>
  );
};
