import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import { ConversationsTabs } from "@/components/pages/conversations/ConversationsTabs";
import * as Dialog from "@/components/pages/conversations/dialogs";

export default function ConversationsPage() {
  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="space-y-6">
          <DashboardTitle
            title="Phân bổ nhân sự"
            description="Quản lý và phân bổ nhân sự cho các cuộc trò chuyện với khách hàng"
          />
          <ConversationsTabs />
        </div>
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
