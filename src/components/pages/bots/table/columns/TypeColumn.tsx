"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IBot } from "@/lib/types/bot";

interface TypeColumnProps {
  row: Row<IBot>;
}

export const TypeColumn = ({ row }: TypeColumnProps) => {
  const type = row.getValue("type") as string;

  return (
    <Badge
      variant="secondary"
      className="border-purple-200 bg-purple-50 text-purple-700 transition-colors hover:bg-purple-100"
    >
      {type === "AI" ? "AI Bot" : "System Bot"}
    </Badge>
  );
};
