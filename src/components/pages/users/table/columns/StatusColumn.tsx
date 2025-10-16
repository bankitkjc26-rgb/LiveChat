"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IUser } from "@/lib/types/user";

interface StatusColumnProps {
  row: Row<IUser>;
}

export const StatusColumn = ({ row }: StatusColumnProps) => {
  const user = row.original;

  return user.isFirstLogin ? (
    <Badge className="border-yellow-200 bg-yellow-100 text-yellow-800">Lần đầu đăng nhập</Badge>
  ) : (
    <Badge className="border-green-200 bg-green-100 text-green-800">Đã kích hoạt</Badge>
  );
};
