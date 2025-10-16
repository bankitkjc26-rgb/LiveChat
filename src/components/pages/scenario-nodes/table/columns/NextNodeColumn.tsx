"use client";

import { Row } from "@tanstack/react-table";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";

interface NextNodeColumnProps {
  row: Row<IScenarioNode>;
}

export const NextNodeColumn = ({ row }: NextNodeColumnProps) => {
  const scenarioNode = row.original;

  // Nếu là SELECT node, hiển thị nextNode từ options
  if (scenarioNode.nodeType === EScenarioNodeType.SELECT) {
    if (!scenarioNode.options || scenarioNode.options.length === 0) {
      return <span className="text-sm text-gray-400">Không có lựa chọn</span>;
    }

    return (
      <div className="space-y-1">
        {scenarioNode.options.map((option, index) => (
          <div key={index} className="text-sm text-gray-900">
            {option.nextNode ? `Bước ${option.nextNode.order}` : "Kết thúc"}
          </div>
        ))}
      </div>
    );
  }

  // Cho MESSAGE và FORM nodes, hiển thị nextNode bình thường
  const nextNode = scenarioNode.nextNode;

  if (!scenarioNode.nextNodeId || !nextNode) {
    return <span className="text-sm text-gray-400">Kết thúc</span>;
  }

  return <div className="text-sm text-gray-900">Bước {nextNode.order}</div>;
};
