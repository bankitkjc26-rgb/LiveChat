"use client";

import { Row } from "@tanstack/react-table";
import { IBot } from "@/lib/types/bot";

interface DescriptionColumnProps {
  row: Row<IBot>;
}

export const DescriptionColumn = ({ row }: DescriptionColumnProps) => {
  const description = row.getValue("description") as string;

  return <div className="text-gray-900">{description || "Không có mô tả"}</div>;
};
