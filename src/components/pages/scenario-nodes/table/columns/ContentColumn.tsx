"use client";

import { Row } from "@tanstack/react-table";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { useRouter } from "next/navigation";

interface ContentColumnProps {
  row: Row<IScenarioNode>;
}

export const ContentColumn = ({ row }: ContentColumnProps) => {
  const scenarioNode = row.original;
  const router = useRouter();

  const handleConfigureForms = () => {
    router.push(`/dashboard/forms/${scenarioNode.formId}/form-fields`);
  };

  const renderContent = () => {
    switch (scenarioNode.nodeType) {
      case EScenarioNodeType.MESSAGE:
        return (
          <div className="max-w-[300px]">
            <div className="truncate text-sm text-gray-900">{scenarioNode.message || "Không có nội dung"}</div>
          </div>
        );

      case EScenarioNodeType.FORM:
        return (
          <div className="max-w-[300px] space-y-2">
            <div className="truncate text-sm text-gray-900">{scenarioNode.message || "Không có nội dung"}</div>

            {scenarioNode.form && (
              <Button variant="outline" size="sm" onClick={handleConfigureForms} className="h-7 cursor-pointer text-xs">
                <Settings className="mr-1 h-3 w-3" />
                {scenarioNode.form.name}
              </Button>
            )}
          </div>
        );

      case EScenarioNodeType.SELECT:
        return (
          <div className="max-w-[300px]">
            <div className="truncate text-sm text-gray-900">{scenarioNode.message || "Không có nội dung"}</div>
            {scenarioNode.options && scenarioNode.options.length > 0 && (
              <div className="mt-1 text-xs text-gray-500">{scenarioNode.options.length} tùy chọn</div>
            )}
          </div>
        );

      default:
        return (
          <div className="max-w-[300px]">
            <div className="truncate text-sm text-gray-900">{scenarioNode.message || "Không có nội dung"}</div>
          </div>
        );
    }
  };

  return renderContent();
};
