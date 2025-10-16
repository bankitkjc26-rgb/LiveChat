"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IDomain } from "@/lib/types/domain";

interface StatusColumnProps {
  row: Row<IDomain>;
}

const getStatusBadgeColor = (isActive: boolean) => {
  if (isActive) {
    return "border-green-200 bg-green-100 text-green-800";
  }
  return "border-gray-200 bg-gray-100 text-gray-800";
};

const getStatusText = (isActive: boolean) => {
  return isActive ? "Hoạt động" : "Không hoạt động";
};

export const StatusColumn = ({ row }: StatusColumnProps) => {
  const isActive = row.getValue("isActive") as boolean;

  return <Badge className={getStatusBadgeColor(isActive)}>{getStatusText(isActive)}</Badge>;
};
