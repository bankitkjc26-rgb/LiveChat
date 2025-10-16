"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IFormField } from "@/lib/types/form-field";

interface RequiredColumnProps {
  row: Row<IFormField>;
}

export const RequiredColumn = ({ row }: RequiredColumnProps) => {
  const field = row.original;

  return (
    <Badge variant={field.required ? "default" : "secondary"} className="w-fit">
      {field.required ? "Có" : "Không"}
    </Badge>
  );
};
