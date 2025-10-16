"use client";

import { Row } from "@tanstack/react-table";
import { IDomain } from "@/lib/types/domain";

interface NameColumnProps {
  row: Row<IDomain>;
}

export const NameColumn = ({ row }: NameColumnProps) => {
  const domain = row.original;

  return (
    <div className="flex items-center space-x-3">
      <div className="min-w-0 flex-1">
        <div className="truncate font-medium text-gray-900" title={domain.name}>
          {domain.name}
        </div>
        {domain.isDefault && <div className="text-xs font-medium text-blue-600">Mặc định</div>}
      </div>
    </div>
  );
};
