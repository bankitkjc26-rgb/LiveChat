import { cn } from "@/lib/utils";
import { createContext, useContext, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { useConversation } from "@/components/providers/ConversationProvider";
import { Avatar } from "@/components/shared/Avatar";
import { History, Info, User, Users, MessageSquare } from "lucide-react";

const ChatSidebarContext = createContext<{
  isSidebarOpen: boolean;
}>({
  isSidebarOpen: false,
});

const ChatSidebarControllerContext = createContext<{
  setIsSidebarOpen: (isSidebarOpen: boolean) => void;
}>({
  setIsSidebarOpen: () => {},
});

export const Outer = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <ChatSidebarContext.Provider value={{ isSidebarOpen }}>
      <ChatSidebarControllerContext.Provider value={{ setIsSidebarOpen }}>
        {children}
      </ChatSidebarControllerContext.Provider>
    </ChatSidebarContext.Provider>
  );
};

export const useChatSidebar = () => {
  return useContext(ChatSidebarContext);
};

export const useChatSidebarController = () => {
  return useContext(ChatSidebarControllerContext);
};

export const Inner = () => {
  const { isSidebarOpen } = useChatSidebar();
  const { conversation } = useConversation();
  const { visitor, agent, createdAt, ipAddress, userAgent } = conversation;

  // Định dạng ngày tháng
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className={cn("h-full w-90 border-r border-gray-200 bg-white", isSidebarOpen ? "block" : "hidden")}>
      <div className="h-full w-90 border-l border-gray-200 bg-white">
        <Tabs defaultValue="info" className="flex h-full flex-col">
          <TabsList className="grid w-full grid-cols-2 rounded-none border-b">
            <TabsTrigger value="info" className="flex items-center gap-2">
              <Info className="h-4 w-4" />
              Thông tin
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              Lịch sử
            </TabsTrigger>
          </TabsList>

          <TabsContent value="info" className="flex-1 space-y-8 overflow-y-auto p-6">
            {/* Thông tin khách hàng */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User className="text-primary h-5 w-5" />
                <h3 className="text-base font-semibold text-gray-900">Thông tin khách hàng</h3>
              </div>

              {/* Chi tiết thông tin khách hàng */}
              <div className="space-y-4 pl-8">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Username</p>
                  <p className="text-base text-gray-900">{visitor.username}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Tên đầy đủ</p>
                  <p className="text-base text-gray-900">{visitor.fullName || "Chưa có thông tin"}</p>
                </div>

                {visitor.vip && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600">VIP</p>
                    <p className="text-base text-gray-900">{visitor.vip}</p>
                  </div>
                )}

                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Số điện thoại</p>
                  <p className="text-base text-gray-900">{visitor.isValidPhone ? "Đã xác thực" : "Chưa xác thực"}</p>
                </div>
              </div>
            </div>

            {/* Thông tin nhân sự */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users className="text-primary h-5 w-5" />
                <h3 className="text-base font-semibold text-gray-900">Thông tin nhân sự</h3>
              </div>
              <div className="pl-8">
                {agent ? (
                  <div className="flex items-center space-x-3">
                    <Avatar fullName={agent.fullName} avatarUrl={agent.avatarUrl} size="md" />
                    <div className="flex flex-col">
                      <p className="text-base font-medium text-gray-900">{agent.fullName}</p>
                      <p className="text-sm text-gray-500">{agent.email}</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200">
                      <Users className="h-5 w-5 text-gray-400" />
                    </div>
                    <div className="flex flex-col">
                      <p className="text-base text-gray-500">Chưa được phân công</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Thông tin cuộc trò chuyện */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <MessageSquare className="text-primary h-5 w-5" />
                <h3 className="text-base font-semibold text-gray-900">Thông tin cuộc trò chuyện</h3>
              </div>
              <div className="space-y-4 pl-8">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">ID Cuộc trò chuyện</p>
                  <p className="font-mono text-sm break-all text-gray-900">{conversation._id}</p>
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-600">Ngày tạo</p>
                  <p className="text-base text-gray-900">{formatDate(createdAt)}</p>
                </div>

                {ipAddress && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600">Địa chỉ IP</p>
                    <p className="text-base text-gray-900">{ipAddress}</p>
                  </div>
                )}

                {userAgent && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-600">User Agent</p>
                    <p className="text-sm leading-relaxed break-all text-gray-900">{userAgent}</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="flex-1 p-4">
            <div className="flex h-full items-center justify-center text-gray-500">
              <div className="text-center">
                <History className="mx-auto mb-4 h-12 w-12 text-gray-300" />
                <p className="text-sm">Lịch sử cuộc trò chuyện</p>
                <p className="mt-1 text-xs text-gray-400">Tính năng đang phát triển</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
