import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const deleteRole = async (axiosInstance: AxiosInstance, roleId: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteRole(roleId);
  }

  const response: IApiResponse<{ success: boolean; message: string }> = await axiosInstance.delete(`/roles/${roleId}`);
  return response.data;
};

// Mock function
const getMockDeleteRole = async (roleId: string): Promise<{ success: boolean; message: string }> => {
  try {
    // Load roles
    const response = await fetch("/__mocks__/roles.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const roles = await response.json();

    // Tìm role cần xóa
    const roleIndex = roles.findIndex((role: any) => role._id === roleId);
    if (roleIndex === -1) {
      throw new Error(`Role with ID ${roleId} not found`);
    }

    // Kiểm tra xem role có phải là default role không
    const role = roles[roleIndex];
    if (role.default) {
      throw new Error("Cannot delete default role");
    }

    // Trong mock, luôn thành công
    return { success: true, message: "Role deleted successfully" };
  } catch (error) {
    console.error("Error deleting mock role:", error);
    throw new Error("Failed to delete role");
  }
};
