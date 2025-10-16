import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IUpdateScenarioNodeRequest {
  order?: number;
  nodeType?: EScenarioNodeType;
  message?: string;
  options?: Array<{
    label: string;
    nextNodeId: string | null;
  }>;
  nextNodeId?: string | null;
  formId?: string | null;
}

export const updateScenarioNode = async (
  axiosInstance: AxiosInstance,
  nodeId: string,
  data: IUpdateScenarioNodeRequest,
) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateScenarioNode(nodeId, data);
  }

  const response: IApiResponse<IScenarioNode> = await axiosInstance.patch(`/scenario-nodes/${nodeId}`, {
    ...data,
    formId: data.formId || null,
  });
  return response.data;
};

// Mock functions
const getMockUpdateScenarioNode = async (nodeId: string, data: IUpdateScenarioNodeRequest) => {
  const response = await fetch("/__mocks__/scenario-nodes.json");
  const scenarioNodes: IScenarioNode[] = await response.json();

  const nodeIndex = scenarioNodes.findIndex((node) => node._id === nodeId);
  if (nodeIndex === -1) {
    throw new Error(`Scenario node with ID ${nodeId} not found`);
  }

  // Cập nhật scenario node

  return scenarioNodes[nodeIndex];
};
