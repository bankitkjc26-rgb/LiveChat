"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { EPermission } from "@/lib/types/permission";
import { useGetPermissions } from "@/lib/queries/permission";

interface RolePermissionsSelectorProps {
  selectedPermissions: EPermission[];
  onPermissionChange: (permissionId: EPermission, checked: boolean) => void;
}

export const RolePermissionsSelector = ({ selectedPermissions, onPermissionChange }: RolePermissionsSelectorProps) => {
  // Lấy permissions từ API
  const { data: permissions, isLoading: isLoadingPermissions } = useGetPermissions();

  // Hiển thị loading nếu đang tải permissions
  if (isLoadingPermissions) {
    return (
      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700">Quyền hạn</Label>
        <div className="flex h-32 items-center justify-center rounded-lg border border-gray-200 bg-gray-50/50">
          <div className="text-sm text-gray-500">Đang tải quyền hạn...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="max-h-60 overflow-y-auto rounded-lg border border-gray-200 bg-gray-50/50 p-4">
        {permissions?.map((permission) => (
          <div key={permission._id} className="flex items-center space-x-3 py-2">
            <Checkbox
              id={permission._id}
              checked={selectedPermissions.includes(permission.permissionCode as EPermission)}
              onCheckedChange={(checked) => onPermissionChange(permission.permissionCode as EPermission, !!checked)}
              className="h-4 w-4"
            />
            <Label htmlFor={permission._id} className="cursor-pointer text-sm text-gray-700">
              {permission.permissionName}
            </Label>
          </div>
        ))}
      </div>
    </div>
  );
};
