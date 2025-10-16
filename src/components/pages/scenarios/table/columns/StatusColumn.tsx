"use client";

import { Row } from "@tanstack/react-table";
import { IScenario } from "@/lib/types/scenario";
import { Badge } from "@/components/ui/badge";

interface StatusColumnProps {
  row: Row<IScenario>;
}

export const StatusColumn = ({ row }: StatusColumnProps) => {
  const scenario = row.original;

  return (
    <Badge
      className={`w-fit ${
        scenario.isActive ? "border-green-200 bg-green-100 text-green-800" : "border-gray-200 bg-gray-100 text-gray-800"
      }`}
    >
      {scenario.isActive ? "Hoạt động" : "Không hoạt động"}
    </Badge>
  );
};
