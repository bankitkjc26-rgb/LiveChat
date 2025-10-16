import { IApiResponse } from "@/lib/types/api-response";
import { AxiosInstance } from "axios";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IVerifyOTPRequest {
  email: string;
  otp: string;
}

export interface IVerifyOTPResponse {
  token: string;
}

export const verifyOTP = async (axiosInstance: AxiosInstance, data: IVerifyOTPRequest) => {
  if (IS_MOCK_DATA) {
    return getMockVerifyOTP(data);
  }

  const response: IApiResponse<IVerifyOTPResponse> = await axiosInstance.post("/auth/verify-otp", data);
  return response.data;
};

// Mock function
const getMockVerifyOTP = async (data: IVerifyOTPRequest): Promise<IVerifyOTPResponse> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!data.email) {
      throw new Error("Email is required");
    }

    if (!data.otp) {
      throw new Error("OTP is required");
    }

    // Kiểm tra format email đơn giản
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error("Invalid email format");
    }

    // Trong mock, chấp nhận OTP là "123456" hoặc bất kỳ OTP nào có 6 chữ số
    if (data.otp.length !== 6 || !/^\d{6}$/.test(data.otp)) {
      throw new Error("Invalid OTP format. OTP must be 6 digits");
    }

    // Trong mock, luôn thành công
    return {
      token: "mock-verification-token-" + Date.now(),
    };
  } catch (error) {
    console.error("Error verifying OTP in mock:", error);
    throw new Error("Failed to verify OTP");
  }
};
