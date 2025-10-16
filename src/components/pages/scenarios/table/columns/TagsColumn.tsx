"use client";

import { Row } from "@tanstack/react-table";
import { IScenario } from "@/lib/types/scenario";
import { Badge } from "@/components/ui/badge";

interface TagsColumnProps {
  row: Row<IScenario>;
}

export const TagsColumn = ({ row }: TagsColumnProps) => {
  const scenario = row.original;

  if (!scenario.tags || scenario.tags.length === 0) {
    return <span className="text-gray-400">Không có tags</span>;
  }

  return (
    <div className="flex flex-wrap gap-1">
      {scenario.tags.slice(0, 3).map((tag, index) => (
        <Badge key={index} variant="secondary" className="text-xs">
          {tag}
        </Badge>
      ))}
      {scenario.tags.length > 3 && (
        <Badge variant="outline" className="text-xs">
          +{scenario.tags.length - 3}
        </Badge>
      )}
    </div>
  );
};
