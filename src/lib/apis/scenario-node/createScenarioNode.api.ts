import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface ICreateScenarioNodeRequest {
  scenarioId: string;
  order: number;
  nodeType: EScenarioNodeType;
  message?: string;
  options?: Array<{
    label: string;
    nextNodeId: string | null;
  }>;
  nextNodeId?: string | null;
  formId?: string | null;
}

export const createScenarioNode = async (axiosInstance: AxiosInstance, data: ICreateScenarioNodeRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateScenarioNode(data);
  }

  const response: IApiResponse<IScenarioNode> = await axiosInstance.post(`/scenario-nodes`, {
    ...data,
    formId: data.formId || null,
  });
  return response.data;
};

// Mock functions
const getMockCreateScenarioNode = async (data: ICreateScenarioNodeRequest) => {
  // Tạo scenario node mới
  const newScenarioNode: IScenarioNode = {
    _id: "node-new-" + Date.now(),
    scenarioId: data.scenarioId,
    order: data.order,
    nodeType: data.nodeType,
    message: data.message || null,
    options: data.options || ([] as any),
    nextNodeId: data.nextNodeId || null,
    nextNode: null,
    formId: data.formId || null,
    form: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return newScenarioNode;
};
