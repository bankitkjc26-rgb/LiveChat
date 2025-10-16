import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IDomain } from "@/lib/types/domain";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetDomainsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const getDomains = async (axiosInstance: AxiosInstance, params: IGetDomainsParams = {}) => {
  if (IS_MOCK_DATA) {
    return getMockDomains(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IDomain>> = await axiosInstance.get("/domains", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockDomains = async (params: IGetDomainsParams = {}) => {
  try {
    const response = await fetch("/__mocks__/domains.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const domains: IDomain[] = await response.json();

    // Xử lý search
    let filteredDomains = domains;
    if (params.search) {
      filteredDomains = domains.filter(
        (domain: IDomain) =>
          domain.name.toLowerCase().includes(params.search!.toLowerCase()) ||
          (domain.description && domain.description.toLowerCase().includes(params.search!.toLowerCase())),
      );
    }

    // Pagination
    const { page = 1, limit = 10 } = params;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = filteredDomains.slice(startIndex, endIndex);

    return {
      items,
      pagination: {
        page,
        limit,
        totalPage: Math.ceil(filteredDomains.length / limit),
        totalItems: filteredDomains.length,
      },
    };
  } catch (error) {
    console.error("Error loading mock domains:", error);
    return {
      items: [],
      pagination: {
        page: 1,
        limit: 10,
        totalPage: 0,
        totalItems: 0,
      },
    };
  }
};
