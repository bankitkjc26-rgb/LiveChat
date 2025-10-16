import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IUser } from "@/lib/types/user";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IUpdateProfileRequest {
  fullName?: string;
  username?: string;
  email?: string;
  avatarUrl?: string;
}

export const updateProfile = async (axiosInstance: AxiosInstance, data: IUpdateProfileRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateProfile(data);
  }

  const response: IApiResponse<IUser> = await axiosInstance.patch("/users/profile", data);
  return response.data;
};

// Mock function
const getMockUpdateProfile = async (data: IUpdateProfileRequest): Promise<IUser> => {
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

    // Cập nhật thông tin user với data mới
    const updatedUser: IUser = {
      ...firstUser,
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return updatedUser;
  } catch (error) {
    console.error("Error updating mock user profile:", error);
    throw new Error("Failed to update mock user profile");
  }
};
