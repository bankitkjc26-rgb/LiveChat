import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPermission } from "@/lib/types/permission";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getPermissions = async (axiosInstance: AxiosInstance) => {
  if (IS_MOCK_DATA) {
    return getMockPermissions();
  }

  const response: IApiResponse<IPermission[]> = await axiosInstance.get("/permissions");
  return response.data;
};

// Mock function
const getMockPermissions = async (): Promise<IPermission[]> => {
  try {
    const response = await fetch("/__mocks__/permissions.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const permissions = await response.json();
    return permissions;
  } catch (error) {
    console.error("Error loading mock permissions:", error);
    return [];
  }
};
