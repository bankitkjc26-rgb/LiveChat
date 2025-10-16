import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IMessage } from "@/lib/types/message";
import { IPaginatedListByKeyset } from "@/lib/types/pagination";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getMessagesByConversationId = async (
  axiosInstance: AxiosInstance,
  conversationId: string,
  cursor?: string,
) => {
  if (IS_MOCK_DATA) {
    return getMockMessagesByConversationId(conversationId, cursor);
  }

  const response: IApiResponse<IPaginatedListByKeyset<IMessage>> = await axiosInstance.get(`/messages`, {
    params: {
      conversationId,
      cursor,
    },
  });
  return response.data;
};

// Mock function
const getMockMessagesByConversationId = async (
  conversationId: string,
  cursor?: string,
): Promise<IPaginatedListByKeyset<IMessage>> => {
  try {
    const response = await fetch("/__mocks__/conversations.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const conversations = await response.json();

    // Tìm conversation theo ID
    const conversation = conversations.find((conv: any) => conv._id === conversationId);
    if (!conversation) {
      throw new Error(`Conversation with ID ${conversationId} not found`);
    }

    // Lấy messages từ conversation
    const messages = conversation.messages || [];

    // Sắp xếp messages theo thời gian (mới nhất trước)
    const sortedMessages = messages.sort(
      (a: IMessage, b: IMessage) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );

    // Pagination với cursor (keyset pagination)
    const limit = 20;
    let startIndex = 0;

    if (cursor) {
      const cursorIndex = sortedMessages.findIndex((msg: IMessage) => msg._id === cursor);
      if (cursorIndex !== -1) {
        startIndex = cursorIndex + 1;
      }
    }

    const endIndex = startIndex + limit;
    const items = sortedMessages.slice(startIndex, endIndex);

    // Tạo cursor cho trang tiếp theo
    const nextCursor = items.length === limit && endIndex < sortedMessages.length ? items[items.length - 1]._id : null;

    return {
      items,
      pagination: {
        nextCursor: nextCursor || undefined,
      },
    };
  } catch (error) {
    console.error("Error loading mock messages by conversation ID:", error);
    return {
      items: [],
      pagination: {
        nextCursor: undefined,
      },
    };
  }
};
