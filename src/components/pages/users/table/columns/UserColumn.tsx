"use client";

import { Row } from "@tanstack/react-table";
import { IUser } from "@/lib/types/user";
import { Avatar } from "@/components/shared/Avatar";

interface UserColumnProps {
  row: Row<IUser>;
}

export const UserColumn = ({ row }: UserColumnProps) => {
  const user = row.original;

  return (
    <div className="flex items-center space-x-3">
      <Avatar fullName={user.fullName} avatarUrl={user.avatarUrl} />
      <div>
        <div className="font-medium text-gray-900">{user.fullName}</div>
        <div className="text-sm text-gray-500">ID: {user._id}</div>
      </div>
    </div>
  );
};
