"use client";

import { Row } from "@tanstack/react-table";
import { IBot } from "@/lib/types/bot";
import { Avatar } from "@/components/shared/Avatar";

interface BotColumnProps {
  row: Row<IBot>;
}

export const BotColumn = ({ row }: BotColumnProps) => {
  const bot = row.original;

  return (
    <div className="flex items-center space-x-3">
      <Avatar fullName={bot.fullName} avatarUrl={bot.avatarUrl} />
      <div>
        <div className="font-medium text-gray-900">{bot.fullName}</div>
        <div className="text-sm text-gray-500">ID: {bot._id}</div>
      </div>
    </div>
  );
};
