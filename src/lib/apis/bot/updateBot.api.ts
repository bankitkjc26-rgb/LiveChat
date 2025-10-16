import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IBot, IUpdateBotRequest } from "@/lib/types/bot";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const updateBot = async (axiosInstance: AxiosInstance, id: string, data: IUpdateBotRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateBot(id, data);
  }

  const response: IApiResponse<IBot> = await axiosInstance.patch(`/bots/${id}`, data);
  return response.data;
};

// Mock functions
const getMockUpdateBot = async (id: string, data: IUpdateBotRequest) => {
  try {
    const response = await fetch("/__mocks__/bots.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const bots: IBot[] = await response.json();

    const botIndex = bots.findIndex((bot) => bot._id === id);
    if (botIndex === -1) {
      throw new Error(`Bot with ID ${id} not found`);
    }

    // Kiểm tra nếu bot là system thì không cho phép cập nhật
    if (bots[botIndex].type === "system") {
      throw new Error("Cannot update system bot");
    }

    // Cập nhật bot
    const updatedBot: IBot = {
      ...bots[botIndex],
      ...data,
      updatedAt: new Date().toISOString(),
    };

    return updatedBot;
  } catch (error) {
    console.error("Error updating mock bot:", error);
    throw new Error("Failed to update mock bot");
  }
};
