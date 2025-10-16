import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IScenario } from "@/lib/types/scenario";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getScenarioById = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockScenarioById(id);
  }

  const response: IApiResponse<IScenario> = await axiosInstance.get(`/scenarios/${id}`);
  return response.data;
};

// Mock functions
const getMockScenarioById = async (id: string): Promise<IScenario> => {
  const response = await fetch("/__mocks__/scenarios.json");
  const scenarios: IScenario[] = await response.json();

  const scenario = scenarios.find((scenario) => scenario._id === id);
  if (!scenario) {
    throw new Error(`Scenario with ID ${id} not found`);
  }

  return scenario;
};
