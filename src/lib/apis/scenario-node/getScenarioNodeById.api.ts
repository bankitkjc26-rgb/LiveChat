import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IScenarioNode } from "@/lib/types/scenario-node";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getScenarioNodeById = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockScenarioNodeById(id);
  }

  const response: IApiResponse<IScenarioNode> = await axiosInstance.get(`/scenario-nodes/${id}`);
  return response.data;
};

// Mock functions
const getMockScenarioNodeById = async (id: string): Promise<IScenarioNode> => {
  const response = await fetch("/__mocks__/scenario-nodes.json");
  const scenarioNodes: IScenarioNode[] = await response.json();

  const node = scenarioNodes.find((node) => node._id === id);
  if (!node) {
    throw new Error(`Scenario node with ID ${id} not found`);
  }

  return node;
};
