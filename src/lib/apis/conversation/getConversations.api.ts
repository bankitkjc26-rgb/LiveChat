import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IConversation, EConversationStatus } from "@/lib/types/conversations";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetConversationsParams {
  page?: number;
  limit?: number;
  status?: EConversationStatus; // Filter theo trạng thái
}

export const getConversations = async (axiosInstance: AxiosInstance, params: IGetConversationsParams) => {
  if (IS_MOCK_DATA) {
    return getMockConversationsPage(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IConversation>> = await axiosInstance.get("/conversations", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockConversations = async (): Promise<IConversation[]> => {
  try {
    const response = await fetch("/__mocks__/conversations.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const conversations = await response.json();
    return conversations;
  } catch (error) {
    console.error("Error loading mock conversations:", error);
    return [];
  }
};

const getMockConversationsPage = async (params: IGetConversationsParams = {}) => {
  const { page = 1, limit = 10, status } = params;
  const conversations = await getMockConversations();

  // Filter theo status nếu có
  let filteredConversations = conversations;
  if (status) {
    filteredConversations = conversations.filter((conv) => conv.status === status);
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const items = filteredConversations.slice(startIndex, endIndex);

  return {
    items,
    pagination: {
      page,
      limit,
      totalPage: Math.ceil(filteredConversations.length / limit),
      totalItems: filteredConversations.length,
    },
  };
};
