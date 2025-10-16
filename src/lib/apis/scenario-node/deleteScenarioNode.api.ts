import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const deleteScenarioNode = async (axiosInstance: AxiosInstance, nodeId: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteScenarioNode(nodeId);
  }

  const response: IApiResponse<{ success: boolean }> = await axiosInstance.delete(`/scenario-nodes/${nodeId}`);
  return response.data;
};

// Mock functions
const getMockDeleteScenarioNode = async (nodeId: string) => {
  const response = await fetch("/__mocks__/scenario-nodes.json");
  const scenarioNodes = await response.json();

  const nodeIndex = scenarioNodes.findIndex((node: any) => node._id === nodeId);
  if (nodeIndex === -1) {
    throw new Error(`Scenario node with ID ${nodeId} not found`);
  }

  return { success: true, message: "Scenario node deleted successfully" };
};
