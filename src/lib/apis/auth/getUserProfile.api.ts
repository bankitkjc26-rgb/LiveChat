import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";
import { IUser } from "@/lib/types/user";

export const getUserProfile = async (axiosInstance: AxiosInstance) => {
  if (IS_MOCK_DATA) {
    return getMockUserProfile();
  }

  const response: IApiResponse<IUser> = await axiosInstance.get("/users/profile");
  return response.data;
};

// Mock function
const getMockUserProfile = async (): Promise<IUser> => {
  try {
    const response = await fetch("/__mocks__/users.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();

    // Lấy user đầu tiên trong danh sách
    const firstUser = users[0];
    if (!firstUser) {
      throw new Error("No users found in mock data");
    }

    return firstUser;
  } catch (error) {
    console.error("Error loading mock user profile:", error);
    throw new Error("Failed to load mock user profile");
  }
};
