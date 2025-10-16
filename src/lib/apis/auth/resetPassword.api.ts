import { IApiResponse } from "@/lib/types/api-response";
import { AxiosInstance } from "axios";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IResetPasswordRequest {
  token: string;
  newPassword: string;
  confirmPassword: string;
}

export interface IResetPasswordResponse {
  message: string;
}

export const resetPassword = async (axiosInstance: AxiosInstance, data: IResetPasswordRequest) => {
  if (IS_MOCK_DATA) {
    return getMockResetPassword(data);
  }

  const response: IApiResponse<IResetPasswordResponse> = await axiosInstance.post("/auth/reset-password", data, {
    headers: {
      Authorization: `Bearer ${data.token}`,
    },
  });
  return response.data;
};

// Mock function
const getMockResetPassword = async (data: IResetPasswordRequest): Promise<IResetPasswordResponse> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!data.token) {
      throw new Error("Token is required");
    }

    if (!data.newPassword || !data.confirmPassword) {
      throw new Error("New password and confirm password are required");
    }

    if (data.newPassword !== data.confirmPassword) {
      throw new Error("New password and confirm password do not match");
    }

    if (data.newPassword.length < 6) {
      throw new Error("New password must be at least 6 characters long");
    }

    // Trong mock, luôn thành công
    return {
      message: "Password reset successfully",
    };
  } catch (error) {
    console.error("Error resetting password in mock:", error);
    throw new Error("Failed to reset password");
  }
};
