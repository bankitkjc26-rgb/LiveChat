import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IDomain } from "@/lib/types/domain";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IUpdateDomainRequest {
  name?: string;
  description?: string;
  isActive?: boolean;
}

export const updateDomain = async (axiosInstance: AxiosInstance, id: string, data: IUpdateDomainRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateDomain(id, data);
  }

  const response: IApiResponse<IDomain> = await axiosInstance.patch(`/domains/${id}`, data);
  return response.data;
};

// Mock functions
const getMockUpdateDomain = async (id: string, data: IUpdateDomainRequest) => {
  try {
    const response = await fetch("/__mocks__/domains.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const domains: IDomain[] = await response.json();

    const domainIndex = domains.findIndex((domain) => domain._id === id);
    if (domainIndex === -1) {
      throw new Error(`Domain with ID ${id} not found`);
    }

    // Cập nhật domain
    const updatedDomain: IDomain = {
      ...domains[domainIndex],
      ...data,
      updatedAt: new Date(),
    };

    return updatedDomain;
  } catch (error) {
    console.error("Error updating mock domain:", error);
    throw new Error("Failed to update mock domain");
  }
};
