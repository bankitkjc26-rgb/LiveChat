import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IConversation } from "@/lib/types/conversations";

export const acceptInvitation = async (axiosInstance: AxiosInstance, conversationId: string) => {
  const response: IApiResponse<IConversation> = await axiosInstance.patch(
    `/conversations/${conversationId}/accept-invitation`,
  );
  return response.data;
};
