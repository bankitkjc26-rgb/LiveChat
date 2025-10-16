import { AxiosInstance } from "axios";
import { IApiResponse } from "../../types/api-response";
import { IPaginatedListByOffset } from "../../types/pagination";
import { IUser } from "../../types/user";
import { IS_MOCK_DATA } from "../../constants/config";

export interface IGetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const getUsers = async (axiosInstance: AxiosInstance, params: IGetUsersParams = {}) => {
  if (IS_MOCK_DATA) {
    return getMockUsersPage(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IUser>> = await axiosInstance.get("/users", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockUsers = async (): Promise<IUser[]> => {
  try {
    const response = await fetch("/__mocks__/users.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const users = await response.json();
    return users;
  } catch (error) {
    console.error("Error loading mock users:", error);
    return [];
  }
};

const getMockUsersPage = async (params: IGetUsersParams = {}) => {
  const { page = 1, limit = 10, search } = params;
  const users = await getMockUsers();

  // Filter theo search nếu có
  let filteredUsers = users;
  if (search) {
    const searchLower = search.toLowerCase();
    filteredUsers = users.filter(
      (user: IUser) =>
        user.fullName.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        user.username.toLowerCase().includes(searchLower),
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const items = filteredUsers.slice(startIndex, endIndex);

  return {
    items,
    pagination: {
      page,
      limit,
      totalPage: Math.ceil(filteredUsers.length / limit),
      totalItems: filteredUsers.length,
    },
  };
};
