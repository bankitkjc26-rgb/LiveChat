"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IRole } from "@/lib/types/role";
import { useGetRoles } from "@/lib/queries/role";

interface UserRoleSelectorProps {
  selectedRoleId: string;
  onRoleChange: (roleId: string) => void;
}

export const UserRoleSelector = ({ selectedRoleId, onRoleChange }: UserRoleSelectorProps) => {
  // Tìm role được chọn để hiển thị tên
  const { data: rolesData, isLoading: isLoadingRoles } = useGetRoles();
  if (isLoadingRoles || !rolesData) return;

  const selectedRole = rolesData.items.find((role) => role._id === selectedRoleId);

  return (
    <div className="space-y-2">
      <Select value={selectedRoleId} onValueChange={onRoleChange}>
        <SelectTrigger className="h-10 w-full">
          <SelectValue placeholder="Chọn vai trò cho người dùng">{selectedRole ? selectedRole.name : ""}</SelectValue>
        </SelectTrigger>
        <SelectContent>
          {rolesData.items.map((role: IRole) => (
            <SelectItem key={role._id} value={role._id}>
              <div className="flex w-full items-center justify-between">
                <div className="flex flex-col">
                  <div>
                    <span>{role.name}</span>
                    {role.isDefault && <span className="ml-2 text-xs text-gray-500">(Mặc định)</span>}
                  </div>
                  <span className="text-xs text-gray-500">{role.permissions.length} quyền hạn</span>
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
