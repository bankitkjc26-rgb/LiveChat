"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IRole } from "@/lib/types/role";
import { NameColumn } from "./NameColumn";
import { PermissionsColumn } from "./PermissionsColumn";
import { DefaultColumn } from "./DefaultColumn";
import { ActionsColumn } from "./ActionsColumn";

export const columns: ColumnDef<IRole>[] = [
  {
    accessorKey: "name",
    header: "Tên vai trò",
    cell: ({ row }) => <NameColumn row={row} />,
  },
  {
    accessorKey: "permissions",
    header: "Quyền hạn",
    cell: ({ row }) => <PermissionsColumn row={row} />,
  },
  {
    accessorKey: "isDefault",
    header: "Mặc định",
    cell: ({ row }) => <DefaultColumn row={row} />,
  },
  {
    id: "actions",
    header: "Thao tác",
    cell: ({ row }) => <ActionsColumn row={row} />,
  },
];
