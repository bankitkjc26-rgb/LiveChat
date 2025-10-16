import { getMessagesByConversationId } from "@/lib/apis/message/getMessagesByConversationId.api";
import { getMessagesForVisitor } from "@/lib/apis/message/getMessagesForVisitor.api";
import { useProfile } from "@/components/providers/ProfileProvider";
import { useSocket } from "@/components/providers/SocketProvider";
import { EC2SMessageEvent } from "@/sockets/enums/message-event.enum";
import { ISocketResponse } from "@/lib/types/socket";
import { EContentType, ESenderType, ICreateMessage, ICreateMessageContent, IMessage } from "@/lib/types/message";
import { IPaginatedListByKeyset } from "@/lib/types/pagination";
import { IUser } from "@/lib/types/user";
import { IVisitor } from "@/lib/types/visitors";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { v4 } from "uuid";
import { useUploadFiles } from "./file";
import { useAxios } from "@/components/providers/AxiosProvider";

export const useGetMesssagesByConversationId = (conversationId: string, senderType: ESenderType) => {
  const { axiosInstance } = useAxios();

  return useInfiniteQuery({
    queryKey: ["messages", conversationId],
    queryFn: ({ pageParam }) =>
      senderType === ESenderType.VISITOR
        ? getMessagesForVisitor(axiosInstance, conversationId, pageParam)
        : getMessagesByConversationId(axiosInstance, conversationId, pageParam),
    getNextPageParam: (lastPage: IPaginatedListByKeyset<IMessage>) => lastPage.pagination.nextCursor,
    initialPageParam: undefined,
    enabled: !!conversationId,
  });
};

export const useSendMessage = (conversationId: string) => {
  const { socket } = useSocket();
  const queryClient = useQueryClient();
  const { profile, senderType } = useProfile();
  const uploadFiles = useUploadFiles();

  const addMessage = useCallback(
    (payload: ICreateMessage) => {
      queryClient.setQueryData(
        ["messages", payload.conversationId],
        (old: { pages: IPaginatedListByKeyset<IMessage>[] }) => {
          if (!old) return old;

          const msg: IMessage = {
            _id: v4(),
            ...payload,
            createdAt: new Date().toISOString(),
            sender: profile as IUser | IVisitor,
            senderType: senderType as ESenderType.USER | ESenderType.VISITOR,
            seq: 1,
          } as IMessage;

          if (old.pages && old.pages.length > 0) {
            const lastMessage = old.pages[0].items[0];
            msg.seq = lastMessage.seq + 1;

            const updatedPages = [...old.pages];
            updatedPages[0] = {
              ...updatedPages[0],
              items: [msg, ...updatedPages[0].items],
            };

            return { ...old, pages: updatedPages };
          }
          return old;
        },
      );
    },
    [queryClient, profile, senderType],
  );

  const sendMessage = useCallback(
    async (data: ICreateMessageContent) => {
      if (!socket) {
        return Promise.reject(new Error("Socket not found"));
      }

      switch (data.contentType) {
        case EContentType.TEXT: {
          const payload: ICreateMessage = {
            clientMessageId: v4(),
            contentType: EContentType.TEXT,
            content: data.content,
            conversationId: conversationId,
          };

          socket.emit(EC2SMessageEvent.MESSAGE_SEND_MESSAGE, payload);
          addMessage(payload);
          return;
        }

        case EContentType.ATTACHMENT: {
          const { text, files, images } = data.content;
          const payload: ICreateMessage = {
            clientMessageId: v4(),
            contentType: EContentType.ATTACHMENT,
            content: { text, files: [], images: [] },
            conversationId: conversationId,
          };

          if (images.length > 0) {
            const uploadedImages = await uploadFiles.mutateAsync(images);
            payload.content.images = uploadedImages;
          }

          if (files.length > 0) {
            const uploadedFiles = await uploadFiles.mutateAsync(files);
            payload.content.files = uploadedFiles;
          }

          socket.emit(EC2SMessageEvent.MESSAGE_SEND_MESSAGE, payload);
          addMessage(payload);
          return;
        }
        case EContentType.SELECTED_SCENARIO: {
          const payload: ICreateMessage = {
            clientMessageId: v4(),
            contentType: EContentType.SELECTED_SCENARIO,
            content: data.content,
            conversationId: conversationId,
          };

          socket.emit(EC2SMessageEvent.MESSAGE_SEND_MESSAGE, payload);
          addMessage(payload);
          return;
        }
        case EContentType.EXECUTED_SCENARIO_NODE: {
          const payload: ICreateMessage = {
            clientMessageId: v4(),
            contentType: EContentType.EXECUTED_SCENARIO_NODE,
            content: data.content,
            conversationId: conversationId,
          };

          socket.emit(EC2SMessageEvent.MESSAGE_SEND_MESSAGE, payload);
          addMessage(payload);
          return;
        }
        default:
          break;
      }
    },
    [socket, addMessage, uploadFiles, conversationId],
  );

  return {
    sendMessage,
    isPending: uploadFiles.isPending,
  };
};

export const useAppendMessage = () => {
  const queryClient = useQueryClient();

  const appendMessage = useCallback(
    (payload: ISocketResponse<IMessage>) => {
      queryClient.setQueryData(
        ["messages", payload.data.conversationId],
        (old: { pages: IPaginatedListByKeyset<IMessage>[] }) => {
          if (!old) return old;

          if (old.pages && old.pages.length > 0) {
            const updatedPages = [...old.pages];
            const firstPage = updatedPages[0];

            if (firstPage && firstPage.items) {
              const existMessage = firstPage.items.find(
                (msg) => msg.clientMessageId && msg.clientMessageId === payload.data.clientMessageId,
              );
              if (existMessage) {
                const items = firstPage.items.map((msg) => {
                  if (!msg.clientMessageId) return msg;
                  if (msg.clientMessageId === payload.data.clientMessageId) return payload.data;
                  return msg;
                });
                updatedPages[0] = {
                  ...firstPage,
                  items: items,
                };
              } else {
                updatedPages[0] = {
                  ...firstPage,
                  items: [payload.data, ...firstPage.items],
                };
              }
            }

            return { ...old, pages: updatedPages };
          }
          return old;
        },
      );
    },
    [queryClient],
  );

  return appendMessage;
};

export const useResetMessagesByConversationId = () => {
  const queryClient = useQueryClient();

  const resetToFirstPage = useCallback(
    (conversationId: string) => {
      // Giữ lại page đầu tiên, bỏ các page khác
      queryClient.setQueryData(
        ["messages", conversationId],
        (oldData: { pages: IPaginatedListByKeyset<IMessage>[] } | undefined) => {
          if (!oldData || !oldData.pages || oldData.pages.length === 0) {
            return oldData;
          }

          return {
            ...oldData,
            pages: [oldData.pages[0]], // Chỉ giữ lại page đầu tiên
          };
        },
      );
    },
    [queryClient],
  );

  return resetToFirstPage;
};

export const useMarkMessageAsReadByOwn = () => {
  const { socket } = useSocket();

  const markMessageAsReadByOwn = useCallback(
    (message: IMessage) => {
      if (!socket) {
        return;
      }
      socket.emit(EC2SMessageEvent.MESSAGE_READ_MESSAGE, {
        seq: message.seq,
        conversationId: message.conversationId,
      });
    },
    [socket],
  );

  return markMessageAsReadByOwn;
};
