"use client";
import { ConversationList } from "@/components/pages/chat/ConversationList/ConversationList";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full overflow-hidden">
      <PanelGroup direction="horizontal" className="h-full">
        {/* Danh sách cuộc trò chuyện - Cột trái */}
        <Panel defaultSize={20} minSize={10} maxSize={30} className="border-r border-gray-200 bg-white">
          <ConversationList />
        </Panel>

        {/* Resize handle */}
        <PanelResizeHandle className="w-1 bg-gray-200 transition-colors duration-200 hover:bg-gray-300" />

        {/* Danh sách tin nhắn và header - Cột giữa */}
        <Panel>{children}</Panel>
      </PanelGroup>
    </div>
  );
}
