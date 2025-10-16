"use client";

import { Row } from "@tanstack/react-table";
import { IConversation } from "@/lib/types/conversations";
import { Avatar } from "../../../../shared/Avatar";

interface VisitorColumnProps {
  row: Row<IConversation>;
}

export const VisitorColumn = ({ row }: VisitorColumnProps) => {
  const visitor = row.original.visitor;

  return (
    <div className="flex min-w-0 items-center space-x-3">
      <Avatar fullName={visitor.fullName || visitor.username} avatarUrl={visitor.avatarUrl} />
      <div className="min-w-0 flex-1">
        <div className="truncate font-medium text-gray-900">{visitor.fullName || visitor.username}</div>
        <div className="truncate text-sm text-gray-500">{visitor.vip}</div>
      </div>
    </div>
  );
};
