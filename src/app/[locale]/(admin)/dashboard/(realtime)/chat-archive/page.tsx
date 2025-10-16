"use client";
import { useSearchParams } from "next/navigation";
import * as Chat from "@/components/pages/chat";

export default function ChatArchivePage() {
  const searchParams = useSearchParams();
  const conversationId = searchParams.get("conversationId");

  if (!conversationId) {
    return null;
  }

  return (
    <Chat.DashboardWrapper conversationId={conversationId}>
      <Chat.Sidebar.Outer>
        <div className="flex h-full w-full overflow-hidden">
          <div className="flex h-full w-full flex-1 flex-col overflow-hidden">
            <Chat.Header />
            <div className="flex flex-1 overflow-hidden">
              <Chat.MessageList />
            </div>
          </div>
          <div className="flex-shrink-0">
            <Chat.Sidebar.Inner />
          </div>
        </div>
      </Chat.Sidebar.Outer>
    </Chat.DashboardWrapper>
  );
}
