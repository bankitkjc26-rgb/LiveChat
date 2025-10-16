import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IForgotPasswordRequest {
  email: string;
}

export interface IForgotPasswordResponse {
  message: string;
}

export const forgotPassword = async (axiosInstance: AxiosInstance, data: IForgotPasswordRequest) => {
  if (IS_MOCK_DATA) {
    return getMockForgotPassword(data);
  }

  const response: IApiResponse<IForgotPasswordResponse> = await axiosInstance.post("/auth/forgot-password", data);
  return response.data;
};

// Mock function
const getMockForgotPassword = async (data: IForgotPasswordRequest): Promise<IForgotPasswordResponse> => {
  try {
    // Kiểm tra email
    if (!data.email) {
      throw new Error("Email is required");
    }

    // Kiểm tra format email đơn giản
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error("Invalid email format");
    }

    // Trong mock, luôn thành công
    return {
      message: "Password reset email sent successfully",
    };
  } catch (error) {
    console.error("Error in mock forgot password:", error);
    throw new Error("Failed to send password reset email");
  }
};
