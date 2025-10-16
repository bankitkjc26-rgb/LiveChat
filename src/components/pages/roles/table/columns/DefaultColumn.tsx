"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IRole } from "@/lib/types/role";

interface DefaultColumnProps {
  row: Row<IRole>;
}

export const DefaultColumn = ({ row }: DefaultColumnProps) => {
  const role = row.original;

  return role.isDefault ? (
    <Badge className="border-green-200 bg-green-50 text-green-700 transition-colors hover:bg-green-100">Mặc định</Badge>
  ) : (
    <Badge variant="outline" className="border-gray-200 text-gray-600 transition-colors hover:bg-gray-50">
      Tùy chỉnh
    </Badge>
  );
};
