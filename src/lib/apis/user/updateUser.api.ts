import { AxiosInstance } from "axios";
import { IApiResponse } from "../../types/api-response";
import { IUser } from "../../types/user";
import { IS_MOCK_DATA } from "../../constants/config";

export interface IUpdateUserRequest {
  fullName?: string;
  username?: string;
  email?: string;
  password?: string;
  roleId?: string;
}

export const updateUser = async (axiosInstance: AxiosInstance, id: string, data: IUpdateUserRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateUser(id, data);
  }

  const response: IApiResponse<IUser> = await axiosInstance.patch(`/users/${id}`, data);
  return response.data;
};

// Mock function
const getMockUpdateUser = async (id: string, data: IUpdateUserRequest): Promise<IUser> => {
  try {
    // Load users
    const response = await fetch("/__mocks__/users.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users: IUser[] = await response.json();

    // Tìm user cần cập nhật
    const userIndex = users.findIndex((user) => user._id === id);
    if (userIndex === -1) {
      throw new Error(`User with ID ${id} not found`);
    }

    const existingUser = users[userIndex];

    // Kiểm tra email format nếu có cập nhật email
    if (data.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        throw new Error("Invalid email format");
      }
    }

    // Load roles nếu có cập nhật role
    let updatedRole = existingUser.role;
    if (data.roleId) {
      const rolesResponse = await fetch("/__mocks__/roles.json");
      if (!rolesResponse.ok) {
        throw new Error(`HTTP error! status: ${rolesResponse.status}`);
      }
      const roles = await rolesResponse.json();
      const selectedRole = roles.find((role: any) => role._id === data.roleId);

      if (!selectedRole) {
        throw new Error("Role not found");
      }
      updatedRole = selectedRole;
    }

    // Cập nhật user
    const updatedUser: IUser = {
      ...existingUser,
      ...data,
      role: updatedRole,
      updatedAt: new Date().toISOString(),
    };

    return updatedUser;
  } catch (error) {
    console.error("Error updating mock user:", error);
    throw new Error("Failed to update user");
  }
};
