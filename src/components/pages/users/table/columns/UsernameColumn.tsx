"use client";

import { Row } from "@tanstack/react-table";
import { IUser } from "@/lib/types/user";

interface UsernameColumnProps {
  row: Row<IUser>;
}

export const UsernameColumn = ({ row }: UsernameColumnProps) => {
  const username = row.getValue("username") as string;

  return <div className="text-gray-900">{username}</div>;
};
