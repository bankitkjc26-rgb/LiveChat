import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IConversation } from "@/lib/types/conversations";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getConversationForVisitor = async (axiosInstance: AxiosInstance) => {
  if (IS_MOCK_DATA) {
    return getMockConversationForVisitor();
  }

  const response: IApiResponse<IConversation> = await axiosInstance.get(`/conversations/for-visitor`);
  return response.data;
};

// Mock function
const getMockConversationForVisitor = async (): Promise<IConversation> => {
  try {
    const response = await fetch("/__mocks__/conversations.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const conversations: IConversation[] = await response.json();

    // Trả về conversation đầu tiên (có thể random hoặc theo logic khác)
    const conversation = conversations[0];
    if (!conversation) {
      throw new Error("No conversations found in mock data");
    }

    return conversation;
  } catch (error) {
    console.error("Error loading mock conversation for visitor:", error);
    throw new Error("Failed to load mock conversation for visitor");
  }
};
