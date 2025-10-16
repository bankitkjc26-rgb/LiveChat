"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";

interface NodeTypeColumnProps {
  row: Row<IScenarioNode>;
}

const getNodeTypeBadgeColor = (nodeType: EScenarioNodeType) => {
  switch (nodeType) {
    case EScenarioNodeType.MESSAGE:
      return "border-blue-200 bg-blue-100 text-blue-800";
    case EScenarioNodeType.SELECT:
      return "border-green-200 bg-green-100 text-green-800";
    case EScenarioNodeType.FORM:
      return "border-purple-200 bg-purple-100 text-purple-800";
    default:
      return "border-gray-200 bg-gray-100 text-gray-800";
  }
};

const getNodeTypeLabel = (nodeType: EScenarioNodeType) => {
  switch (nodeType) {
    case EScenarioNodeType.MESSAGE:
      return "Tin nhắn";
    case EScenarioNodeType.SELECT:
      return "Lựa chọn";
    case EScenarioNodeType.FORM:
      return "Biểu mẫu";
    default:
      return "Không xác định";
  }
};

export const NodeTypeColumn = ({ row }: NodeTypeColumnProps) => {
  const scenarioNode = row.original;

  return (
    <Badge className={getNodeTypeBadgeColor(scenarioNode.nodeType)}>{getNodeTypeLabel(scenarioNode.nodeType)}</Badge>
  );
};
