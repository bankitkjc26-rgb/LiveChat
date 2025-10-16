import { AxiosInstance } from "axios";
import { IConversation } from "@/lib/types/conversations";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getConversationById = async (axiosInstance: AxiosInstance, conversationId: string) => {
  if (IS_MOCK_DATA) {
    return getMockConversationById(conversationId);
  }

  const response: IApiResponse<IConversation> = await axiosInstance.get(`/conversations/${conversationId}`);
  return response.data;
};

// Mock function
const getMockConversationById = async (conversationId: string): Promise<IConversation> => {
  try {
    const response = await fetch("/__mocks__/conversations.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const conversations: IConversation[] = await response.json();

    const conversation = conversations.find((conv) => conv._id === conversationId);
    if (!conversation) {
      throw new Error(`Conversation with ID ${conversationId} not found`);
    }

    return conversation;
  } catch (error) {
    console.error("Error loading mock conversation by ID:", error);
    throw new Error("Failed to load mock conversation");
  }
};
