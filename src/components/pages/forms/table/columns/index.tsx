"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IForm } from "@/lib/types/form";
import { NameColumn } from "./NameColumn";
import { StatusColumn } from "./StatusColumn";
import { CreatedAtColumn } from "./CreatedAtColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IForm>[] = [
  {
    accessorKey: "name",
    header: "Tên biểu mẫu",
    cell: ({ row }) => <NameColumn row={row} />,
  },
  {
    accessorKey: "isActive",
    header: "Trạng thái",
    cell: ({ row }) => <StatusColumn row={row} />,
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
