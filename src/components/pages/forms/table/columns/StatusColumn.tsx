"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IForm } from "@/lib/types/form";

interface StatusColumnProps {
  row: Row<IForm>;
}

export const StatusColumn = ({ row }: StatusColumnProps) => {
  const form = row.original;

  return (
    <Badge
      className={`w-fit ${
        form.isActive ? "border-green-200 bg-green-100 text-green-800" : "border-gray-200 bg-gray-100 text-gray-800"
      }`}
    >
      {form.isActive ? "Hoạt động" : "Tạm dừng"}
    </Badge>
  );
};
