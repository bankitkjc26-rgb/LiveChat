import { IConversation } from "@/lib/types/conversations";
import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";

export const endConversation = async (axiosInstance: AxiosInstance, conversationId: string) => {
  const response: IApiResponse<IConversation> = await axiosInstance.patch(`/conversations/${conversationId}/end`);
  return response.data;
};
