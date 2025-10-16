import { AxiosInstance } from "axios";
import { IApiResponse } from "../../types/api-response";
import { IUser } from "../../types/user";
import { IS_MOCK_DATA } from "../../constants/config";

export interface ICreateUserRequest {
  fullName: string;
  username: string;
  email: string;
  password?: string;
  roleId: string;
}

export const createUser = async (axiosInstance: AxiosInstance, data: ICreateUserRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateUser(data);
  }

  const response: IApiResponse<IUser> = await axiosInstance.post("/users", data);
  return response.data;
};

// Mock function
const getMockCreateUser = async (data: ICreateUserRequest): Promise<IUser> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!data.fullName || !data.username || !data.email || !data.roleId) {
      throw new Error("Full name, username, email, and role ID are required");
    }

    // Kiểm tra format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      throw new Error("Invalid email format");
    }

    // Load roles để lấy thông tin role
    const rolesResponse = await fetch("/__mocks__/roles.json");
    if (!rolesResponse.ok) {
      throw new Error(`HTTP error! status: ${rolesResponse.status}`);
    }
    const roles = await rolesResponse.json();
    const selectedRole = roles.find((role: any) => role._id === data.roleId);

    if (!selectedRole) {
      throw new Error("Role not found");
    }

    // Tạo user mới
    const newUser: IUser = {
      _id: "user-new-" + Date.now(),
      fullName: data.fullName,
      username: data.username,
      email: data.email,
      avatarUrl: null,
      role: selectedRole,
      isFirstLogin: false,
      isDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return newUser;
  } catch (error) {
    console.error("Error creating mock user:", error);
    throw new Error("Failed to create user");
  }
};
