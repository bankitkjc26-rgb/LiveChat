import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const deleteScenario = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteScenario(id);
  }

  const response: IApiResponse<{ success: boolean }> = await axiosInstance.delete(`/scenarios/${id}`);
  return response.data;
};

// Mock functions
const getMockDeleteScenario = async (id: string) => {
  const response = await fetch("/__mocks__/scenarios.json");
  const scenarios = await response.json();

  const scenarioIndex = scenarios.findIndex((scenario: any) => scenario._id === id);
  if (scenarioIndex === -1) {
    throw new Error(`Scenario with ID ${id} not found`);
  }

  return { success: true, message: "Scenario deleted successfully" };
};
