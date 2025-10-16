"use client";

import { Row } from "@tanstack/react-table";
import { IRole } from "@/lib/types/role";

interface NameColumnProps {
  row: Row<IRole>;
}

export const NameColumn = ({ row }: NameColumnProps) => {
  const name = row.getValue("name") as string;

  return <div className="font-medium text-gray-900">{name}</div>;
};
