import { ColumnDef } from "@tanstack/react-table";
import { IScenarioNode } from "@/lib/types/scenario-node";
import { OrderColumn } from "./OrderColumn";
import { NodeTypeColumn } from "./NodeTypeColumn";
import { ContentColumn } from "./ContentColumn";
import { NextNodeColumn } from "./NextNodeColumn";
import { CreatedAtColumn } from "./CreatedAtColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IScenarioNode>[] = [
  {
    accessorKey: "order",
    header: "Thứ tự",
    cell: ({ row }) => <OrderColumn row={row} />,
  },
  {
    accessorKey: "nodeType",
    header: "Loại bước",
    cell: ({ row }) => <NodeTypeColumn row={row} />,
  },
  {
    accessorKey: "content",
    header: "Nội dung",
    cell: ({ row }) => <ContentColumn row={row} />,
  },
  {
    accessorKey: "nextNodeId",
    header: "Bước tiếp theo",
    cell: ({ row }) => <NextNodeColumn row={row} />,
  },
  {
    accessorKey: "createdAt",
    header: "Ngày tạo",
    cell: ({ row }) => <CreatedAtColumn row={row} />,
  },
  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => <ActionsColumn row={row} />,
  },
];
