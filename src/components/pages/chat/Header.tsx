"use client";
import { useState } from "react";
import { Avatar } from "@/components/shared/Avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronRight, Info, PhoneOff } from "lucide-react";
import { useConversation } from "@/components/providers/ConversationProvider";
import { useChatSidebar, useChatSidebarController } from "./Sidebar";
import { useEndConversation } from "@/lib/queries/conversation";
import { EConversationStatus } from "@/lib/types/conversations";

export const Header = () => {
  const { conversation } = useConversation();
  const { isSidebarOpen } = useChatSidebar();
  const { setIsSidebarOpen } = useChatSidebarController();
  const [showEndDialog, setShowEndDialog] = useState(false);
  const endConversationMutation = useEndConversation();
  return (
    <div className="border-b border-gray-200 bg-white px-4 py-3">
      <div className="flex items-center justify-between">
        {/* Thông tin visitor */}
        <div className="flex items-center space-x-3">
          <Avatar fullName={conversation.visitor.fullName} avatarUrl={conversation.visitor.avatarUrl} size="md" />

          <div className="flex flex-col">
            <h3 className="font-medium text-gray-900">
              {conversation.visitor.fullName || conversation.visitor.username}
            </h3>
            <p className="text-sm text-gray-500">{conversation.visitor.vip}</p>
          </div>
        </div>

        {/* Các nút điều khiển */}
        <div className="flex items-center space-x-4">
          {/* Nút kết thúc cuộc trò chuyện - chỉ hiển thị khi conversation chưa done */}
          {conversation.status !== EConversationStatus.DONE && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowEndDialog(true)}
              disabled={endConversationMutation.isPending}
              className="cursor-pointer border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50 disabled:opacity-50"
            >
              <PhoneOff className="mr-1 h-4 w-4" />
              {endConversationMutation.isPending ? "Đang xử lý..." : "Kết thúc"}
            </Button>
          )}

          {/* Nút toggle sidebar */}
          <Button variant="ghost" size="sm" onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="cursor-pointer">
            <span className="sr-only">{isSidebarOpen ? "Đóng thông tin" : "Mở thông tin"}</span>
            <Info className="h-4 w-4" />
            <ChevronRight
              className={`ml-1 h-4 w-4 transition-transform duration-200 ${isSidebarOpen ? "rotate-180" : ""}`}
            />
          </Button>
        </div>
      </div>

      {/* Dialog xác nhận kết thúc cuộc trò chuyện */}
      <Dialog open={showEndDialog} onOpenChange={setShowEndDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <PhoneOff className="h-5 w-5 text-red-600" />
              Kết thúc cuộc trò chuyện
            </DialogTitle>
            <DialogDescription className="text-left">
              Bạn có chắc chắn muốn kết thúc cuộc trò chuyện với{" "}
              <span className="font-medium">{conversation.visitor.fullName || conversation.visitor.username}</span>?
              Hành động này không thể hoàn tác.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-2">
            <Button variant="outline" onClick={() => setShowEndDialog(false)} className="flex-1">
              Hủy
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                endConversationMutation.mutate(conversation._id, {
                  onSuccess: () => {
                    setShowEndDialog(false);
                  },
                  onError: (error) => {
                    console.error("Lỗi khi kết thúc cuộc trò chuyện:", error);
                    // Có thể thêm toast notification ở đây
                  },
                });
              }}
              disabled={endConversationMutation.isPending}
              className="flex-1"
            >
              <PhoneOff className="mr-1 h-4 w-4" />
              {endConversationMutation.isPending ? "Đang xử lý..." : "Kết thúc"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
