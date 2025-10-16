import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IConversation } from "@/lib/types/conversations";

export const rejectInvitation = async (axiosInstance: AxiosInstance, conversationId: string) => {
  const response: IApiResponse<IConversation> = await axiosInstance.patch(
    `/conversations/${conversationId}/reject-invitation`,
  );
  return response.data;
};
