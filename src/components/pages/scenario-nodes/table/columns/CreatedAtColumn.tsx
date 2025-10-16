"use client";

import { Row } from "@tanstack/react-table";
import { IScenarioNode } from "@/lib/types/scenario-node";

interface CreatedAtColumnProps {
  row: Row<IScenarioNode>;
}

export const CreatedAtColumn = ({ row }: CreatedAtColumnProps) => {
  const scenarioNode = row.original;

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

  return <div className="text-sm text-gray-600">{formatDate(scenarioNode.createdAt)}</div>;
};
