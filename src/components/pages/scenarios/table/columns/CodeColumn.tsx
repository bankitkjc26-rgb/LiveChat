"use client";

import { Row } from "@tanstack/react-table";
import { IScenario } from "@/lib/types/scenario";

interface CodeColumnProps {
  row: Row<IScenario>;
}

export const CodeColumn = ({ row }: CodeColumnProps) => {
  const scenario = row.original;

  return <div className="rounded bg-gray-50 px-2 py-1 font-mono text-sm text-gray-600">{scenario.code}</div>;
};
