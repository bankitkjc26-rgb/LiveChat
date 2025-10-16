"use client";

import { Row } from "@tanstack/react-table";
import { IScenario } from "@/lib/types/scenario";

interface CreatedAtColumnProps {
  row: Row<IScenario>;
}

export const CreatedAtColumn = ({ row }: CreatedAtColumnProps) => {
  const scenario = row.original;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return <div className="text-sm text-gray-600">{formatDate(scenario.createdAt)}</div>;
};
