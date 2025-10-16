"use client";

import { Row } from "@tanstack/react-table";
import { IScenarioNode } from "@/lib/types/scenario-node";

interface OrderColumnProps {
  row: Row<IScenarioNode>;
}

export const OrderColumn = ({ row }: OrderColumnProps) => {
  const scenarioNode = row.original;

  return <div className="flex items-center justify-start text-sm">Bước {scenarioNode.order}</div>;
};
