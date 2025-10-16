"use client";

import { Row } from "@tanstack/react-table";
import { IDomain } from "@/lib/types/domain";

interface DescriptionColumnProps {
  row: Row<IDomain>;
}

export const DescriptionColumn = ({ row }: DescriptionColumnProps) => {
  const description = row.getValue("description") as string | null;

  if (!description) {
    return <div className="text-sm text-gray-400 italic">Không có mô tả</div>;
  }

  return (
    <div className="max-w-xs">
      <div className="truncate text-sm text-gray-700" title={description}>
        {description}
      </div>
    </div>
  );
};
