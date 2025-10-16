"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IBot } from "@/lib/types/bot";
import { BotColumn } from "./columns/BotColumn";
import { DescriptionColumn } from "./columns/DescriptionColumn";
import { TypeColumn } from "./columns/TypeColumn";
import { ActionsColumn } from "./columns/ActionsColumn";

export const createBotColumns = (): ColumnDef<IBot>[] => {
  return [
    {
      accessorKey: "bot",
      header: "Bot",
      cell: ({ row }) => <BotColumn row={row} />,
    },
    {
      accessorKey: "description",
      header: "Mô tả",
      cell: ({ row }) => <DescriptionColumn row={row} />,
    },
    {
      accessorKey: "type",
      header: "Loại bot",
      cell: ({ row }) => <TypeColumn row={row} />,
    },
    {
      id: "actions",
      header: "Thao tác",
      cell: ({ row }) => <ActionsColumn row={row} />,
    },
  ];
};
