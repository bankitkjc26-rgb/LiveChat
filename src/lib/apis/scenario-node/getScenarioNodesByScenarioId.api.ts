import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IScenarioNode } from "@/lib/types/scenario-node";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetScenarioNodesByScenarioIdParams {
  scenarioId: string;
  page?: number;
  limit?: number;
  search?: string;
}

export const getScenarioNodesByScenarioId = async (
  axiosInstance: AxiosInstance,
  params: IGetScenarioNodesByScenarioIdParams,
) => {
  if (IS_MOCK_DATA) {
    return getMockScenarioNodesByScenarioId(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IScenarioNode>> = await axiosInstance.get(`/scenario-nodes`, {
    params,
  });
  return response.data;
};

// Mock functions
const getMockScenarioNodesByScenarioId = async (params: IGetScenarioNodesByScenarioIdParams) => {
  const response = await fetch("/__mocks__/scenario-nodes.json");
  const scenarioNodes: IScenarioNode[] = await response.json();

  // Lọc theo scenarioId
  let filteredNodes = scenarioNodes.filter((node: IScenarioNode) => node.scenarioId === params.scenarioId);

  // Xử lý search
  if (params.search) {
    filteredNodes = filteredNodes.filter(
      (node: IScenarioNode) =>
        node.message?.toLowerCase().includes(params.search!.toLowerCase()) ||
        node.nodeType.toLowerCase().includes(params.search!.toLowerCase()),
    );
  }

  // Sắp xếp theo order
  filteredNodes.sort((a, b) => a.order - b.order);

  // Pagination
  const { page = 1, limit = 10 } = params;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const items = filteredNodes.slice(startIndex, endIndex);

  return {
    items,
    pagination: {
      page,
      limit,
      totalPage: Math.ceil(filteredNodes.length / limit),
      totalItems: filteredNodes.length,
    },
  };
};
