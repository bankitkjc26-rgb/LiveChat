"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IConversation } from "@/lib/types/conversations";
import { VisitorColumn } from "./VisitorColumn";
import { AgentColumn } from "./AgentColumn";
import { StatusColumn } from "./StatusColumn";
import { LastMessageColumn } from "./LastMessageColumn";
import { CreatedAtColumn } from "./CreatedAtColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IConversation>[] = [
  {
    accessorKey: "visitor",
    header: "Thông tin khách hàng",
    cell: ({ row }) => <VisitorColumn row={row} />,
  },
  {
    accessorKey: "agent",
    header: "Nhân sự tiếp nhận",
    cell: ({ row }) => <AgentColumn row={row} />,
  },
  {
    accessorKey: "status",
    header: "Trạng thái",
    cell: ({ row }) => <StatusColumn row={row} />,
  },
  {
    accessorKey: "lastMessage",
    header: "Tin nhắn cuối cùng",
    cell: ({ row }) => <LastMessageColumn row={row} />,
  },
  {
    accessorKey: "createdAt",
    header: "Thời gian tạo",
    cell: ({ row }) => <CreatedAtColumn row={row} />,
  },
  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => <ActionsColumn row={row} />,
  },
];
