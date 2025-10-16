import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IConversation } from "@/lib/types/conversations";

export const forceAssignConversation = async (
  axiosInstance: AxiosInstance,
  conversationId: string,
  agentId: string,
) => {
  const response: IApiResponse<IConversation> = await axiosInstance.patch(
    `/conversations/${conversationId}/force-assign`,
    {
      agentId,
    },
  );
  return response.data;
};
