import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IScenario } from "@/lib/types/scenario";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetScenariosParams {
  page?: number;
  limit?: number;
  search?: string;
  isActive?: boolean;
}

export const getScenarios = async (axiosInstance: AxiosInstance, params: IGetScenariosParams = {}) => {
  if (IS_MOCK_DATA) {
    return getMockScenarios(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IScenario>> = await axiosInstance.get("/scenarios", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockScenarios = async (params: IGetScenariosParams = {}) => {
  const response = await fetch("/__mocks__/scenarios.json");
  const scenarios: IScenario[] = await response.json();

  // Xử lý params (filter, search, etc.)
  let filteredScenarios = scenarios;

  if (params.search) {
    filteredScenarios = scenarios.filter(
      (scenario: IScenario) =>
        scenario.name.toLowerCase().includes(params.search!.toLowerCase()) ||
        scenario.code.toLowerCase().includes(params.search!.toLowerCase()) ||
        scenario.description?.toLowerCase().includes(params.search!.toLowerCase()),
    );
  }

  if (params.isActive !== undefined) {
    filteredScenarios = filteredScenarios.filter((scenario: IScenario) => scenario.isActive === params.isActive);
  }

  // Pagination
  const { page = 1, limit = 10 } = params;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const items = filteredScenarios.slice(startIndex, endIndex);

  return {
    items,
    pagination: {
      page,
      limit,
      totalPage: Math.ceil(filteredScenarios.length / limit),
      totalItems: filteredScenarios.length,
    },
  };
};
