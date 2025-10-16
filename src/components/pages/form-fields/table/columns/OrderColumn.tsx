"use client";

import { Row } from "@tanstack/react-table";
import { IFormField } from "@/lib/types/form-field";

interface OrderColumnProps {
  row: Row<IFormField>;
}

export const OrderColumn = ({ row }: OrderColumnProps) => {
  const field = row.original;

  return <div className="text-basic">{field.order}</div>;
};
