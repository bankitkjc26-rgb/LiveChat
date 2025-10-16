"use client";

import { useGetConversationsInChat } from "@/lib/queries/conversation";
import ScrollView, { ScrollViewHandle } from "@/components/pages/chat/ScrollView/ScrollView";
import { useMemo, useRef } from "react";
import { ConversationItem } from "../ConversationItem/ConversationItem";
import { EConversationStatus } from "@/lib/types/conversations";

export const ConversationListArchive = () => {
  const scrollViewRef = useRef<ScrollViewHandle>(null);
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetConversationsInChat({
    status: EConversationStatus.DONE,
  });

  const conversations = useMemo(() => {
    return data?.pages?.flatMap((page) => page.items) || [];
  }, [data]);

  return (
    <div className="h-full">
      <ScrollView
        ref={scrollViewRef}
        onLoadNext={fetchNextPage}
        hasNext={!!hasNextPage}
        isLoadingNext={!!isFetchingNextPage}
        threshold={20}
        preserveScrollOnPrepend
      >
        {conversations.map((conversation) => (
          <ConversationItem key={conversation._id} conversation={conversation} />
        ))}
      </ScrollView>
    </div>
  );
};
