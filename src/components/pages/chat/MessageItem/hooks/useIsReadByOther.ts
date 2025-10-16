import { useConversation } from "@/components/providers/ConversationProvider";
import { useMemo } from "react";

/**
 * B1: Loại bỏ người dùng hiện tại ra khỏi lastReadSeqPerUser
 * B2: Lấy số lớn nhất trong lastReadSeqPerUser
 * B3: So sánh số lớn nhất với seq
 * @param seq message seq
 * @returns true if the message is read
 */
export const useIsReadByOther = (seq: number, senderId: string) => {
  const { conversation } = useConversation();

  const maxLastReadSeq = useMemo(() => {
    const lastReadSeqPerUser = { ...conversation.lastReadSeqPerUser };
    delete lastReadSeqPerUser[senderId];
    const values = Object.values(lastReadSeqPerUser);

    if (values.length === 0) {
      return 0;
    }

    return Math.max(...values);
  }, [conversation, senderId]);

  return maxLastReadSeq >= seq;
};
