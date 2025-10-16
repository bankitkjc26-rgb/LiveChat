import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IRole } from "@/lib/types/role";
import { IS_MOCK_DATA } from "@/lib/constants/config";
import { EPermission } from "@/lib/types/permission";

export interface IUpdateRoleRequest {
  name?: string;
  permissions?: EPermission[];
  default?: boolean;
}

export const updateRole = async (axiosInstance: AxiosInstance, roleId: string, data: IUpdateRoleRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateRole(roleId, data);
  }

  const response: IApiResponse<IRole> = await axiosInstance.patch(`/roles/${roleId}`, data);
  return response.data;
};

// Mock function
const getMockUpdateRole = async (roleId: string, data: IUpdateRoleRequest): Promise<IRole> => {
  try {
    // Load roles
    const response = await fetch("/__mocks__/roles.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const roles: IRole[] = await response.json();

    // Tìm role cần cập nhật
    const roleIndex = roles.findIndex((role) => role._id === roleId);
    if (roleIndex === -1) {
      throw new Error(`Role with ID ${roleId} not found`);
    }

    const existingRole = roles[roleIndex];

    // Load permissions nếu có cập nhật permissions
    let updatedPermissions = existingRole.permissions;
    if (data.permissions) {
      const permissionsResponse = await fetch("/__mocks__/permissions.json");
      if (!permissionsResponse.ok) {
        throw new Error(`HTTP error! status: ${permissionsResponse.status}`);
      }
      const allPermissions = await permissionsResponse.json();

      // Validate permissions
      const validPermissions = data.permissions.filter((permissionCode) =>
        allPermissions.some((perm: any) => perm.permissionCode === permissionCode),
      );

      updatedPermissions = validPermissions.map((permissionCode) => {
        const permission = allPermissions.find((perm: any) => perm.permissionCode === permissionCode);
        return {
          _id: permission._id,
          permissionName: permission.permissionName,
          permissionCode: permission.permissionCode,
          createdAt: permission.createdAt,
          updatedAt: permission.updatedAt,
        };
      });
    }

    // Cập nhật role
    const updatedRole: IRole = {
      ...existingRole,
      ...data,
      permissions: updatedPermissions,
      updatedAt: new Date().toISOString(),
    };

    return updatedRole;
  } catch (error) {
    console.error("Error updating mock role:", error);
    throw new Error("Failed to update role");
  }
};
