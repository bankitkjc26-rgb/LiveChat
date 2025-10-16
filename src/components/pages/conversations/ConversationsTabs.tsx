"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConversationsTable } from "./table/ConversationsTable";
import { EConversationStatus } from "@/lib/types/conversations";

interface ConversationsTabsProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

export const ConversationsTabs = ({ activeTab, onTabChange }: ConversationsTabsProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Lấy tab hiện tại từ query params, mặc định là "all"
  const currentActiveTab = activeTab || searchParams.get("tab") || "all";

  const handleTabChange = useCallback(
    (tab: string) => {
      if (onTabChange) {
        onTabChange(tab);
      } else {
        // Cập nhật query params mà không reload trang
        const params = new URLSearchParams(searchParams.toString());
        if (tab === "all") {
          params.delete("tab"); // Xóa param nếu là tab "all"
        } else {
          params.set("tab", tab);
        }

        // Cập nhật URL với query params mới
        router.push(`?${params.toString()}`, { scroll: false });
      }
    },
    [router, searchParams, onTabChange],
  );
  const tabs = [
    {
      id: "all",
      label: "Tất cả",
      value: undefined, // Không filter theo status
    },
    {
      id: EConversationStatus.WAITING,
      label: "Chờ phản hồi",
      value: EConversationStatus.WAITING,
    },
    {
      id: EConversationStatus.QUEUED,
      label: "Hàng đợi",
      value: EConversationStatus.QUEUED,
    },
    {
      id: EConversationStatus.INVITED,
      label: "Đã mời",
      value: EConversationStatus.INVITED,
    },
    {
      id: EConversationStatus.PROCESSING,
      label: "Đang xử lý",
      value: EConversationStatus.PROCESSING,
    },
    {
      id: EConversationStatus.DONE,
      label: "Hoàn thành",
      value: EConversationStatus.DONE,
    },
  ];

  return (
    <Tabs value={currentActiveTab} onValueChange={handleTabChange} className="w-full">
      <TabsList className="mb-6 grid w-full grid-cols-6">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.id} value={tab.id} className="cursor-pointer text-sm">
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {tabs.map((tab) => (
        <TabsContent key={tab.id} value={tab.id} className="mt-0">
          <ConversationsTable status={tab.value} />
        </TabsContent>
      ))}
    </Tabs>
  );
};
