"use client";

import * as Header from "@/components/pages/widget/Header";
import { ConversationProvider } from "@/components/providers/ConversationProvider";
import { ProfileProvider } from "@/components/providers/ProfileProvider";
import { useSession } from "@/components/providers/SessionProvider";
import { SocketProvider } from "@/components/providers/SocketProvider";
import { useGetConversationForVisitor } from "@/lib/queries/conversation";
import { ESenderType } from "@/lib/types/message";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function WidgetChatLayout({ children }: { children: React.ReactNode }) {
  const { accessToken } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!accessToken) {
      router.push(`/widget/register`);
    }
  }, [accessToken, router]);

  if (!accessToken) {
    return null;
  }

  return <Wrapper>{children}</Wrapper>;
}

const Wrapper = ({ children }: { children: React.ReactNode }) => {
  const { data: conversation, isFetched } = useGetConversationForVisitor();
  const router = useRouter();

  useEffect(() => {
    if (!conversation && isFetched) {
      router.push(`/widget/register`);
    }
  }, [conversation, router, isFetched]);

  if (!conversation) {
    return null;
  }

  return (
    <SocketProvider>
      <ProfileProvider profile={conversation.visitor} senderType={ESenderType.VISITOR}>
        <ConversationProvider conversation={conversation}>
          <div className="flex h-screen flex-col">
            <Header.ChatPage />

            <div className="flex-1 overflow-hidden">{children}</div>
          </div>
        </ConversationProvider>
      </ProfileProvider>
    </SocketProvider>
  );
};
