import { IApiResponse } from "@/lib/types/api-response";
import { AxiosInstance } from "axios";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface ILoginRequest {
  username: string;
  password: string;
}

export interface ILoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    _id: string;
    email: string;
    fullName: string;
    role: string;
  };
}

export const login = async (axiosInstance: AxiosInstance, data: ILoginRequest) => {
  if (IS_MOCK_DATA) {
    return getMockLogin(data);
  }

  const response: IApiResponse<ILoginResponse> = await axiosInstance.post("/auth/login", data);
  return response.data;
};

// Mock function
const getMockLogin = async (data: ILoginRequest): Promise<ILoginResponse> => {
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

    // Kiểm tra username/password (trong mock, chấp nhận bất kỳ thông tin nào)
    if (!data.username || !data.password) {
      throw new Error("Username and password are required");
    }

    return {
      accessToken: "mock-access-token-" + Date.now(),
      refreshToken: "mock-refresh-token-" + Date.now(),
      user: {
        _id: firstUser._id,
        email: firstUser.email,
        fullName: firstUser.fullName,
        role: firstUser.role.name,
      },
    };
  } catch (error) {
    console.error("Error in mock login:", error);
    throw new Error("Failed to login with mock data");
  }
};
