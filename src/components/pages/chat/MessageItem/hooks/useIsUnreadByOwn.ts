import { useConversation } from "@/components/providers/ConversationProvider";
import { useProfile } from "@/components/providers/ProfileProvider";

export const useIsUnreadByOwn = (seq: number) => {
  const { profile } = useProfile();
  const { conversation } = useConversation();
  const lastRead = conversation.lastReadSeqPerUser[profile._id] || 0;
  return seq > lastRead;
};
