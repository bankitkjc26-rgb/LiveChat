"use client";

import { ColumnDef } from "@tanstack/react-table";
import { IUser } from "@/lib/types/user";
import { UserColumn } from "./columns/UserColumn";
import { UsernameColumn } from "./columns/UsernameColumn";
import { EmailColumn } from "./columns/EmailColumn";
import { RoleColumn } from "./columns/RoleColumn";
import { StatusColumn } from "./columns/StatusColumn";
import { ActionsColumn } from "./columns/ActionsColumn";

export const createUserColumns = (): ColumnDef<IUser>[] => {
  return [
    {
      accessorKey: "user",
      header: "Người dùng",
      cell: ({ row }) => <UserColumn row={row} />,
    },
    {
      accessorKey: "username",
      header: "Tên đăng nhập",
      cell: ({ row }) => <UsernameColumn row={row} />,
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => <EmailColumn row={row} />,
    },
    {
      accessorKey: "role",
      header: "Vai trò",
      cell: ({ row }) => <RoleColumn row={row} />,
    },
    {
      accessorKey: "status",
      header: "Trạng thái",
      cell: ({ row }) => <StatusColumn row={row} />,
    },
    {
      id: "actions",
      header: "Thao tác",
      cell: ({ row }) => <ActionsColumn row={row} />,
    },
  ];
};
