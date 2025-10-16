"use client";

import { Row } from "@tanstack/react-table";
import { IConversation } from "@/lib/types/conversations";

interface CreatedAtColumnProps {
  row: Row<IConversation>;
}

export const CreatedAtColumn = ({ row }: CreatedAtColumnProps) => {
  const createdAt = row.getValue("createdAt") as string;
  const date = new Date(createdAt);

  return (
    <div className="min-w-0">
      <div className="text-sm text-gray-900" title={date.toLocaleString("vi-VN")}>
        {date.toLocaleDateString("vi-VN")}
      </div>
    </div>
  );
};
