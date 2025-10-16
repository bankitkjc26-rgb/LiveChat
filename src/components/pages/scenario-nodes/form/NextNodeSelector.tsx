"use client";

import { useMemo } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";
import { useGetScenarioNodes } from "@/lib/queries/scenario-node";

interface NextNodeSelectorProps {
  scenarioId: string;
  value: string | null;
  onChange: (value: string | null) => void;
  excludeNodeId?: string; // Node ID cần loại bỏ (thường là node đang edit)
  placeholder?: string;
  className?: string; // Custom className cho SelectTrigger
}

export const NextNodeSelector = ({
  scenarioId,
  value,
  onChange,
  excludeNodeId,
  placeholder = "Chọn bước tiếp theo (để trống nếu kết thúc)",
  className = "h-12",
}: NextNodeSelectorProps) => {
  // Lấy danh sách các node hiện có
  const { data: existingNodes } = useGetScenarioNodes({
    scenarioId,
    page: 1,
    limit: 100, // Lấy tất cả nodes
  });

  // Tạo danh sách nodes cho dropdown (loại bỏ node được exclude)
  const availableNodes = useMemo(() => {
    if (!existingNodes?.items) return [];

    return existingNodes.items.filter((node) => !excludeNodeId || node._id !== excludeNodeId);
  }, [existingNodes?.items, excludeNodeId]);

  // Helper function để hiển thị nội dung node
  const getNodeDisplayContent = (node: IScenarioNode) => {
    switch (node.nodeType) {
      case EScenarioNodeType.MESSAGE:
        return node.message || "Không có nội dung";
      case EScenarioNodeType.SELECT:
        const optionCount = node.options?.length || 0;
        return `${optionCount} lựa chọn`;
      case EScenarioNodeType.FORM:
        return node.form?.name || node.message || "Biểu mẫu thu thập thông tin";
      default:
        return "Không xác định";
    }
  };

  // Helper function để hiển thị type với màu sắc
  const getNodeTypeDisplay = (nodeType: EScenarioNodeType) => {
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

  // Tìm node được chọn để hiển thị thông tin
  const selectedNode = availableNodes.find((node) => node._id === value);

  return (
    <Select value={value || "END"} onValueChange={(val) => onChange(val === "END" ? null : val)}>
      <SelectTrigger className={`w-full py-5 ${className}`}>
        <SelectValue placeholder={placeholder}>
          {value === "END" || !value ? (
            "Kết thúc"
          ) : selectedNode ? (
            <div className="flex w-full flex-col items-start space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-blue-600">Bước {selectedNode.order}</span>
                  <span className="text-sm text-gray-600">{getNodeTypeDisplay(selectedNode.nodeType)}</span>
                </div>
              </div>
            </div>
          ) : (
            placeholder
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="END">Kết thúc</SelectItem>
        {availableNodes.map((node) => (
          <SelectItem key={node._id} value={node._id}>
            <div className="flex w-full flex-col space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-blue-600">Bước {node.order}</span>
                  <span className="text-sm text-gray-600">{getNodeTypeDisplay(node.nodeType)}</span>
                </div>
              </div>
              <div className="max-w-[300px] truncate text-xs text-gray-500" title={getNodeDisplayContent(node)}>
                {getNodeDisplayContent(node)}
              </div>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
