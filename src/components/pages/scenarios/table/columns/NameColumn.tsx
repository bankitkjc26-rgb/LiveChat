"use client";

import { Row } from "@tanstack/react-table";
import { IScenario } from "@/lib/types/scenario";

interface NameColumnProps {
  row: Row<IScenario>;
}

export const NameColumn = ({ row }: NameColumnProps) => {
  const scenario = row.original;

  return (
    <div className="flex flex-col">
      <div className="font-medium text-gray-900">{scenario.name}</div>
      {scenario.description && (
        <div className="max-w-[200px] truncate text-sm text-gray-500">{scenario.description}</div>
      )}
    </div>
  );
};
