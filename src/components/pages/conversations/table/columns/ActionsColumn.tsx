"use client";

import { Row } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Check, X, UserCheck } from "lucide-react";
import { IConversation, EConversationStatus } from "@/lib/types/conversations";
import * as Dialog from "../../dialogs";
import { useUserCurrent } from "@/components/providers/UserCurrentProvider";

interface ActionsColumnProps {
  row: Row<IConversation>;
}

export const ActionsColumn = ({ row }: ActionsColumnProps) => {
  const { user } = useUserCurrent();
  const conversation = row.original;
  const { status, agent } = conversation;
  const isCurrentUserAgent = user && agent && agent._id === user._id;
  const { open } = Dialog.useDialogControl();

  // Handler functions tự quản lý trong component
  const handleAcceptSupport = (e: React.MouseEvent) => {
    e.stopPropagation();
    open({
      name: "accept-support",
      props: { conversation },
    });
  };

  const handleAcceptInvitation = (e: React.MouseEvent) => {
    e.stopPropagation();
    open({
      name: "accept-invitation",
      props: { conversation },
    });
  };

  const handleRejectInvitation = (e: React.MouseEvent) => {
    e.stopPropagation();
    open({
      name: "reject-invitation",
      props: { conversation },
    });
  };

  // Không hiển thị nút gì cho các trạng thái: waiting, done, processing
  if (
    status === EConversationStatus.WAITING ||
    status === EConversationStatus.DONE ||
    status === EConversationStatus.PROCESSING
  ) {
    return <div className="text-sm text-gray-400">-</div>;
  }

  // Trạng thái queued: có nút nhận hỗ trợ
  if (status === EConversationStatus.QUEUED) {
    return (
      <Button variant="outline" size="sm" onClick={handleAcceptSupport} className="h-8 cursor-pointer px-3 text-xs">
        <UserCheck className="mr-1 h-3 w-3" />
        Nhận hỗ trợ
      </Button>
    );
  }

  // Trạng thái invited: có nút đồng ý và từ chối (chỉ khi agent là user hiện tại)
  if (status === EConversationStatus.INVITED && isCurrentUserAgent) {
    return (
      <div className="flex items-center space-x-1">
        <Button
          variant="outline"
          size="sm"
          onClick={handleAcceptInvitation}
          className="h-8 w-8 cursor-pointer p-0 hover:bg-green-50 hover:text-green-600"
          title="Đồng ý"
        >
          <Check className="h-3 w-3" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRejectInvitation}
          className="h-8 w-8 cursor-pointer p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
          title="Từ chối"
        >
          <X className="h-3 w-3" />
        </Button>
      </div>
    );
  }

  // Trạng thái invited nhưng không phải agent hiện tại
  if (status === EConversationStatus.INVITED && !isCurrentUserAgent) {
    return <div className="text-sm text-gray-400">-</div>;
  }

  return <div className="text-sm text-gray-400">-</div>;
};
