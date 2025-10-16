import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IConversation } from "@/lib/types/conversations";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const createConversationForVisitor = async (axiosInstance: AxiosInstance, data: { username: string }) => {
  if (IS_MOCK_DATA) {
    return getMockCreateConversationForVisitor(data);
  }

  const response: IApiResponse<{ accessToken: string; conversation: IConversation }> = await axiosInstance.post(
    "/conversations/for-visitor",
    data,
  );
  return response.data;
};

// Mock function
const getMockCreateConversationForVisitor = async (data: { username: string }) => {
  try {
    const response = await fetch("/__mocks__/conversations.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const conversations: IConversation[] = await response.json();

    // Tìm conversation có visitor với username tương ứng
    const existingConversation = conversations.find((conv) => conv.visitor.fullName === data.username);

    if (existingConversation) {
      // Nếu đã có conversation, trả về conversation đó
      return {
        accessToken: "mock-access-token-" + Date.now(),
        conversation: existingConversation,
      };
    } else {
      // Tạo conversation mới
      const newConversation: IConversation = {
        _id: "conv-new-" + Date.now(),
        status: "waiting" as any,
        lastReadSeq: 0,
        lastReadSeqPerUser: {},
        lastMessage: null,
        lastMessageSeq: null,
        visitor: {
          _id: "visitor-new-" + Date.now(),
          fullName: data.username,
          avatarUrl: null,
          username: data.username,
          vip: null,
          vipNumber: null,
          isValidPhone: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        agent: null,
        createdAt: new Date().toISOString(),
        ipAddress: null,
        userAgent: null,
      };

      return {
        accessToken: "mock-access-token-" + Date.now(),
        conversation: newConversation,
      };
    }
  } catch (error) {
    console.error("Error creating mock conversation for visitor:", error);
    throw new Error("Failed to create mock conversation");
  }
};
