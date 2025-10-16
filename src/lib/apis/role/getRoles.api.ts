import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IRole } from "@/lib/types/role";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetRolesParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const getRoles = async (axiosInstance: AxiosInstance, params: IGetRolesParams = {}) => {
  if (IS_MOCK_DATA) {
    return getMockRolesPage(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IRole>> = await axiosInstance.get("/roles", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockRoles = async (): Promise<IRole[]> => {
  try {
    const response = await fetch("/__mocks__/roles.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const roles = await response.json();
    return roles;
  } catch (error) {
    console.error("Error loading mock roles:", error);
    return [];
  }
};

const getMockRolesPage = async (params: IGetRolesParams = {}) => {
  const { page = 1, limit = 10, search } = params;
  const roles = await getMockRoles();

  // Filter theo search nếu có
  let filteredRoles = roles;
  if (search) {
    const searchLower = search.toLowerCase();
    filteredRoles = roles.filter((role: IRole) => role.name.toLowerCase().includes(searchLower));
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const items = filteredRoles.slice(startIndex, endIndex);

  return {
    items,
    pagination: {
      page,
      limit,
      totalPage: Math.ceil(filteredRoles.length / limit),
      totalItems: filteredRoles.length,
    },
  };
};
