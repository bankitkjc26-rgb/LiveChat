import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IRole } from "@/lib/types/role";
import { IS_MOCK_DATA } from "@/lib/constants/config";
import { EPermission } from "@/lib/types/permission";

export interface ICreateRoleRequest {
  name: string;
  permissions: EPermission[];
}

export const createRole = async (axiosInstance: AxiosInstance, data: ICreateRoleRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateRole(data);
  }

  const response: IApiResponse<IRole> = await axiosInstance.post("/roles", data);
  return response.data;
};

// Mock function
const getMockCreateRole = async (data: ICreateRoleRequest): Promise<IRole> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!data.name) {
      throw new Error("Role name is required");
    }

    // Load permissions để validate và tạo relationships
    const permissionsResponse = await fetch("/__mocks__/permissions.json");
    if (!permissionsResponse.ok) {
      throw new Error(`HTTP error! status: ${permissionsResponse.status}`);
    }
    const allPermissions = await permissionsResponse.json();

    // Validate permissions
    const validPermissions = data.permissions.filter((permissionCode) =>
      allPermissions.some((perm: any) => perm.permissionCode === permissionCode),
    );

    // Tạo role mới
    const newRole: IRole = {
      _id: "role-new-" + Date.now(),
      name: data.name,
      permissions: validPermissions.map((permissionCode) => {
        const permission = allPermissions.find((perm: any) => perm.permissionCode === permissionCode);
        return {
          _id: permission._id,
          permissionName: permission.permissionName,
          permissionCode: permission.permissionCode,
          createdAt: permission.createdAt,
          updatedAt: permission.updatedAt,
        };
      }),
      isDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return newRole;
  } catch (error) {
    console.error("Error creating mock role:", error);
    throw new Error("Failed to create role");
  }
};
