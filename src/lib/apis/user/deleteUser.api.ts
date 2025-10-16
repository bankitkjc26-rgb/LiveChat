import { AxiosInstance } from "axios";
import { IApiResponse } from "../../types/api-response";
import { IS_MOCK_DATA } from "../../constants/config";

export const deleteUser = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteUser(id);
  }

  const response: IApiResponse<{ success: boolean }> = await axiosInstance.delete(`/users/${id}`);
  return response.data;
};

// Mock function
const getMockDeleteUser = async (id: string): Promise<{ success: boolean }> => {
  try {
    // Load users
    const response = await fetch("/__mocks__/users.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();

    // Tìm user cần xóa
    const userIndex = users.findIndex((user: any) => user._id === id);
    if (userIndex === -1) {
      throw new Error(`User with ID ${id} not found`);
    }

    // Trong mock, luôn thành công
    return { success: true };
  } catch (error) {
    console.error("Error deleting mock user:", error);
    throw new Error("Failed to delete user");
  }
};
