import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IScenario } from "@/lib/types/scenario";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface ICreateScenarioRequest {
  code: string;
  name: string;
  description?: string;
  tags?: string[];
  isActive?: boolean;
}

export const createScenario = async (axiosInstance: AxiosInstance, data: ICreateScenarioRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateScenario(data);
  }

  const response: IApiResponse<IScenario> = await axiosInstance.post("/scenarios", data);
  return response.data;
};

// Mock functions
const getMockCreateScenario = async (data: ICreateScenarioRequest) => {
  // Tạo scenario mới
  const newScenario: IScenario = {
    _id: "scenario-new-" + Date.now(),
    code: data.code,
    name: data.name,
    description: data.description || null,
    tags: data.tags || [],
    isActive: data.isActive ?? true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return newScenario;
};
