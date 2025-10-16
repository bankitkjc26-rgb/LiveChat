import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IChangePasswordResponse {
  message: string;
}

export const changePassword = async (axiosInstance: AxiosInstance, data: IChangePasswordRequest) => {
  if (IS_MOCK_DATA) {
    return getMockChangePassword(data);
  }

  const response: IApiResponse<IChangePasswordResponse> = await axiosInstance.patch("/auth/change-password", data);
  return response.data;
};

// Mock function
const getMockChangePassword = async (data: IChangePasswordRequest): Promise<IChangePasswordResponse> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!data.oldPassword || !data.newPassword || !data.confirmPassword) {
      throw new Error("All password fields are required");
    }

    if (data.newPassword !== data.confirmPassword) {
      throw new Error("New password and confirm password do not match");
    }

    if (data.newPassword.length < 6) {
      throw new Error("New password must be at least 6 characters long");
    }

    // Trong mock, luôn thành công
    return {
      message: "Password changed successfully",
    };
  } catch (error) {
    console.error("Error changing password in mock:", error);
    throw new Error("Failed to change password");
  }
};
