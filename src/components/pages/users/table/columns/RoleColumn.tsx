"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IUser } from "@/lib/types/user";

interface RoleColumnProps {
  row: Row<IUser>;
}

export const RoleColumn = ({ row }: RoleColumnProps) => {
  const role = row.original.role;

  return role ? (
    <Badge variant="secondary" className="border-blue-200 bg-blue-50 text-blue-700 transition-colors hover:bg-blue-100">
      {role.name}
    </Badge>
  ) : (
    <Badge variant="outline" className="border-gray-200 text-gray-500">
      Chưa có vai trò
    </Badge>
  );
};
