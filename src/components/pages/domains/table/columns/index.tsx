"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IDomain } from "@/lib/types/domain";
import { NameColumn } from "./NameColumn";
import { DescriptionColumn } from "./DescriptionColumn";
import { StatusColumn } from "./StatusColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IDomain>[] = [
  {
    accessorKey: "name",
    header: "Tên domain",
    cell: ({ row }) => <NameColumn row={row} />,
  },
  {
    accessorKey: "description",
    header: "Mô tả",
    cell: ({ row }) => <DescriptionColumn row={row} />,
  },
  {
    accessorKey: "isActive",
    header: "Trạng thái",
    cell: ({ row }) => <StatusColumn row={row} />,
  },
  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => <ActionsColumn row={row} />,
  },
];
