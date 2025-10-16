"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IRole } from "@/lib/types/role";

interface PermissionsColumnProps {
  row: Row<IRole>;
}

export const PermissionsColumn = ({ row }: PermissionsColumnProps) => {
  const role = row.original;

  return (
    <div className="flex flex-wrap gap-1.5">
      {role.permissions.slice(0, 3).map((permission) => (
        <Badge
          key={permission._id}
          variant="secondary"
          className="border-blue-200 bg-blue-50 text-xs text-blue-700 transition-colors hover:bg-blue-100"
        >
          {permission.permissionName}
        </Badge>
      ))}
      {role.permissions.length > 3 && (
        <Badge variant="outline" className="border-gray-200 text-xs text-gray-500 transition-colors hover:bg-gray-50">
          +{role.permissions.length - 3} khác
        </Badge>
      )}
    </div>
  );
};
