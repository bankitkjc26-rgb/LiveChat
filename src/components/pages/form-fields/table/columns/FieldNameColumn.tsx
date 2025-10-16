"use client";

import { Row } from "@tanstack/react-table";
import { IFormField } from "@/lib/types/form-field";

interface FieldNameColumnProps {
  row: Row<IFormField>;
}

export const FieldNameColumn = ({ row }: FieldNameColumnProps) => {
  const field = row.original;

  return (
    <div className="flex flex-col">
      <div className="font-medium text-gray-900">{field.fieldName}</div>
      <div className="text-sm text-gray-500">{field.label}</div>
    </div>
  );
};
