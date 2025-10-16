import { Loading } from "@/components/shared/Loading";
import { ConversationProvider } from "@/components/providers/ConversationProvider";
import { useGetConversationById } from "@/lib/queries/conversation";

export const DashboardWrapper = ({
  children,
  conversationId,
}: {
  children: React.ReactNode;
  conversationId: string;
}) => {
  const { data: conversation, isLoading: isLoadingConversation } = useGetConversationById(conversationId);

  if (isLoadingConversation) {
    return <Loading />;
  }

  if (!conversation) {
    return null;
  }

  return <ConversationProvider conversation={conversation}>{children}</ConversationProvider>;
};
