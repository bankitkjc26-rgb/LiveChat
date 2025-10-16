import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IScenario } from "@/lib/types/scenario";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IUpdateScenarioRequest {
  code?: string;
  name?: string;
  description?: string;
  tags?: string[];
  isActive?: boolean;
}

export const updateScenario = async (axiosInstance: AxiosInstance, id: string, data: IUpdateScenarioRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateScenario(id, data);
  }

  const response: IApiResponse<IScenario> = await axiosInstance.patch(`/scenarios/${id}`, data);
  return response.data;
};

// Mock functions
const getMockUpdateScenario = async (id: string, data: IUpdateScenarioRequest) => {
  const response = await fetch("/__mocks__/scenarios.json");
  const scenarios: IScenario[] = await response.json();

  const scenarioIndex = scenarios.findIndex((scenario) => scenario._id === id);
  if (scenarioIndex === -1) {
    throw new Error(`Scenario with ID ${id} not found`);
  }

  // Cập nhật scenario
  const updatedScenario: IScenario = {
    ...scenarios[scenarioIndex],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return updatedScenario;
};
