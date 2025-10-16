import { createConversationForVisitor } from "@/lib/apis/conversation/createConversationForVisitor.api";
import { getConversationForVisitor } from "@/lib/apis/conversation/getConversationForVisitor.api";
import { useSessionControl } from "@/components/providers/SessionProvider";
import { useMutation, useQuery, useQueryClient, useInfiniteQuery } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getConversations } from "@/lib/apis/conversation/getConversations.api";
import { IGetConversationsParams } from "@/lib/apis/conversation/getConversations.api";
import { getConversationById } from "@/lib/apis/conversation/getConversationById.api";
import { acceptSupport } from "@/lib/apis/conversation/acceptSupport.api";
import { acceptInvitation } from "@/lib/apis/conversation/acceptInvitation.api";
import { rejectInvitation } from "@/lib/apis/conversation/rejectInvitation.api";
import { forceAssignConversation } from "@/lib/apis/conversation/forceAssignConversation.api";
import { endConversation } from "@/lib/apis/conversation/endConversation.api";
import { useCallback } from "react";
import { IConversation } from "@/lib/types/conversations";
import { IPaginatedListByOffset } from "@/lib/types/pagination";

// Định nghĩa type cho infinite query data
interface IInfiniteQueryData {
  pages: IPaginatedListByOffset<IConversation>[];
  pageParams: number[];
}

export const useGetConversationForVisitor = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["conversation-for-visitor"],
    queryFn: () => getConversationForVisitor(axiosInstance),
  });
};

export const useGetConversations = (params: IGetConversationsParams = {}) => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["conversations", params.status || "all", params],
    queryFn: () => getConversations(axiosInstance, params),
  });
};

export const useCreateConversationForVisitor = () => {
  const queryClient = useQueryClient();
  const sessionControl = useSessionControl();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: { username: string }) => createConversationForVisitor(axiosInstance, data),
    onSuccess: (data) => {
      // Cập nhật query cache khi thành công
      queryClient.setQueryData(["conversation-for-visitor"], data.conversation);

      // Lưu session
      sessionControl.setAccessToken(data.accessToken);
    },
  });
};

export const useGetConversationsInChat = (params: Omit<IGetConversationsParams, "page">) => {
  const { axiosInstance } = useAxios();

  return useInfiniteQuery({
    queryKey: ["chat", params.status, params],
    queryFn: ({ pageParam = 1 }) => getConversations(axiosInstance, { ...params, page: pageParam }),
    getNextPageParam: (lastPage) => {
      // Kiểm tra xem có trang tiếp theo không dựa trên pagination object
      const { pagination } = lastPage;
      if (pagination.page < pagination.totalPage) {
        return pagination.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });
};

export const useGetConversationById = (conversationId?: string | null) => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["conversation", conversationId],
    queryFn: () => getConversationById(axiosInstance, conversationId!),
    enabled: !!conversationId,
  });
};

export const useUpdateConversation = () => {
  const queryClient = useQueryClient();

  const updateConversation = useCallback(
    (conversation: IConversation) => {
      console.log("UPDATE CONVERSATION", conversation);
      // Update conversation by ID
      queryClient.setQueryData(["conversation", conversation._id], conversation);

      // Update conversation trong trang chat

      // Xóa conversation cũ khỏi tất cả các tab conversations
      queryClient.setQueriesData(
        { queryKey: ["conversations"] },
        (oldData: IPaginatedListByOffset<IConversation> | undefined) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            items: oldData.items.filter((item: IConversation) => item._id !== conversation._id),
          };
        },
      );

      // Thêm conversation mới vào tab status hiện tại (đầu tiên)
      queryClient.setQueriesData(
        { queryKey: ["conversations", conversation.status] },
        (oldData: IPaginatedListByOffset<IConversation> | undefined) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            items: [conversation, ...oldData.items],
          };
        },
      );

      queryClient.setQueriesData(
        { queryKey: ["conversations", "all"] },
        (oldData: IPaginatedListByOffset<IConversation> | undefined) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            items: [conversation, ...oldData.items],
          };
        },
      );

      queryClient.setQueriesData(
        { queryKey: ["chat", conversation.status] },
        (oldData: IInfiniteQueryData | undefined) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page, pageIndex: number) => {
              if (pageIndex === 0) {
                // Page đầu tiên: filter conversation cũ và thêm conversation mới lên đầu
                const filteredItems = page.items.filter((item: IConversation) => item._id !== conversation._id);
                return {
                  ...page,
                  items: [conversation, ...filteredItems],
                };
              } else {
                // Các page khác: chỉ filter conversation cũ
                return {
                  ...page,
                  items: page.items.filter((item: IConversation) => item._id !== conversation._id),
                };
              }
            }),
          };
        },
      );
    },
    [queryClient],
  );

  return updateConversation;
};

export const useUpdateConversationForVisitor = () => {
  const queryClient = useQueryClient();

  const updateConversation = useCallback(
    (conversation: IConversation) => {
      queryClient.setQueryData(["conversation-for-visitor"], conversation);
    },
    [queryClient],
  );

  return updateConversation;
};

export const useUpdateLastReadSeqPerUserByConversationId = () => {
  const queryClient = useQueryClient();

  const updateLastReadSeqPerUserByConversationId = useCallback(
    (conversationId: string, senderId: string, seq: number) => {
      // Update trong trang chat
      queryClient.setQueryData(["chat"], (oldData: IInfiniteQueryData | undefined) => {
        if (!oldData || !oldData.pages) return oldData;

        return {
          ...oldData,
          pages: oldData.pages.map((page) => ({
            ...page,
            items: page.items.map((conversation: IConversation) => {
              if (conversation._id === conversationId) {
                return {
                  ...conversation,
                  lastReadSeqPerUser: {
                    ...conversation.lastReadSeqPerUser,
                    [senderId]:
                      conversation.lastReadSeqPerUser[senderId] > seq ? conversation.lastReadSeqPerUser[senderId] : seq,
                  },
                };
              }
              return conversation;
            }),
          })),
        };
      });

      // Update trong conversation detail
      queryClient.setQueryData(["conversation", conversationId], (oldData: IConversation | undefined) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          lastReadSeqPerUser: {
            ...oldData.lastReadSeqPerUser,
            [senderId]: oldData.lastReadSeqPerUser[senderId] > seq ? oldData.lastReadSeqPerUser[senderId] : seq,
          },
        };
      });

      // Update trong conversation for visitor
      queryClient.setQueryData(["conversation-for-visitor"], (oldData: IConversation | undefined) => {
        if (!oldData) return oldData;

        return {
          ...oldData,
          lastReadSeqPerUser: {
            ...oldData.lastReadSeqPerUser,
            [senderId]: oldData.lastReadSeqPerUser[senderId] > seq ? oldData.lastReadSeqPerUser[senderId] : seq,
          },
        };
      });
    },
    [queryClient],
  );

  return updateLastReadSeqPerUserByConversationId;
};

export const useAcceptSupport = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();
  const updateConversation = useUpdateConversation();

  return useMutation({
    mutationFn: (conversationId: string) => acceptSupport(axiosInstance, conversationId),
    onSuccess: (conversation) => {
      // Cập nhật conversation trong cache
      updateConversation(conversation);

      // Invalidate conversations list để refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
};

export const useAcceptInvitation = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();
  const updateConversation = useUpdateConversation();

  return useMutation({
    mutationFn: (conversationId: string) => acceptInvitation(axiosInstance, conversationId),
    onSuccess: (conversation) => {
      // Cập nhật conversation trong cache
      updateConversation(conversation);

      // Invalidate conversations list để refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
};

export const useRejectInvitation = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();
  const updateConversation = useUpdateConversation();

  return useMutation({
    mutationFn: (conversationId: string) => rejectInvitation(axiosInstance, conversationId),
    onSuccess: (conversation) => {
      // Cập nhật conversation trong cache
      updateConversation(conversation);

      // Invalidate conversations list để refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
};

export const useForceAssignConversation = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();
  const updateConversation = useUpdateConversation();

  return useMutation({
    mutationFn: ({ conversationId, agentId }: { conversationId: string; agentId: string }) =>
      forceAssignConversation(axiosInstance, conversationId, agentId),
    onSuccess: (conversation) => {
      // Cập nhật conversation trong cache
      updateConversation(conversation);

      // Invalidate conversations list để refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
};

export const useEndConversation = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();
  const updateConversation = useUpdateConversation();

  return useMutation({
    mutationFn: (conversationId: string) => endConversation(axiosInstance, conversationId),
    onSuccess: (conversation) => {
      // Cập nhật conversation trong cache
      updateConversation(conversation);

      // Invalidate conversations list để refetch
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      queryClient.invalidateQueries({ queryKey: ["chat"] });
    },
  });
};
