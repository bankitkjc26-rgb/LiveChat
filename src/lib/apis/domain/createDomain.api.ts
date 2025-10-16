import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IDomain } from "@/lib/types/domain";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface ICreateDomainRequest {
  name: string;
  description?: string;
  isActive?: boolean;
}

export const createDomain = async (axiosInstance: AxiosInstance, data: ICreateDomainRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateDomain(data);
  }

  const response: IApiResponse<IDomain> = await axiosInstance.post("/domains", data);
  return response.data;
};

// Mock functions
const getMockCreateDomain = async (data: ICreateDomainRequest) => {
  try {
    const response = await fetch("/__mocks__/domains.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const domains: IDomain[] = await response.json();

    // Tạo domain mới
    const newDomain: IDomain = {
      _id: "domain-new-" + Date.now(),
      name: data.name,
      description: data.description || null,
      isActive: data.isActive ?? true,
      isDefault: false, // Domain mới không bao giờ là default
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    return newDomain;
  } catch (error) {
    console.error("Error creating mock domain:", error);
    throw new Error("Failed to create mock domain");
  }
};
