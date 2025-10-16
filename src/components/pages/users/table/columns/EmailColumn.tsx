"use client";

import { Row } from "@tanstack/react-table";
import { IUser } from "@/lib/types/user";

interface EmailColumnProps {
  row: Row<IUser>;
}

export const EmailColumn = ({ row }: EmailColumnProps) => {
  const email = row.getValue("email") as string;
  
  return <div className="text-gray-900">{email}</div>;
};
