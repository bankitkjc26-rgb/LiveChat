import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IBot, IGetBotsParams } from "@/lib/types/bot";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getBots = async (axiosInstance: AxiosInstance, params: IGetBotsParams = {}) => {
  if (IS_MOCK_DATA) {
    return getMockBots(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IBot>> = await axiosInstance.get("/bots", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockBots = async (params: IGetBotsParams = {}) => {
  try {
    const response = await fetch("/__mocks__/bots.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const bots: IBot[] = await response.json();

    // Xử lý search
    let filteredBots = bots;
    if (params.search) {
      filteredBots = bots.filter(
        (bot: IBot) =>
          bot.fullName.toLowerCase().includes(params.search!.toLowerCase()) ||
          (bot.description && bot.description.toLowerCase().includes(params.search!.toLowerCase())),
      );
    }

    // Pagination
    const { page = 1, limit = 10 } = params;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = filteredBots.slice(startIndex, endIndex);

    return {
      items,
      pagination: {
        page,
        limit,
        totalPage: Math.ceil(filteredBots.length / limit),
        totalItems: filteredBots.length,
      },
    };
  } catch (error) {
    console.error("Error loading mock bots:", error);
    return {
      items: [],
      pagination: {
        page: 1,
        limit: 10,
        totalPage: 0,
        totalItems: 0,
      },
    };
  }
};
