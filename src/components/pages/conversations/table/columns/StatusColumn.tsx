"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IConversation, EConversationStatus } from "@/lib/types/conversations";

interface StatusColumnProps {
  row: Row<IConversation>;
}

// Helper function để lấy màu sắc cho status badge
const getStatusBadgeColor = (status: EConversationStatus) => {
  switch (status) {
    case EConversationStatus.WAITING:
      return "border-yellow-200 bg-yellow-100 text-yellow-800";
    case EConversationStatus.QUEUED:
      return "border-blue-200 bg-blue-100 text-blue-800";
    case EConversationStatus.INVITED:
      return "border-purple-200 bg-purple-100 text-purple-800";
    case EConversationStatus.PROCESSING:
      return "border-orange-200 bg-orange-100 text-orange-800";
    case EConversationStatus.DONE:
      return "border-green-200 bg-green-100 text-green-800";
    default:
      return "border-gray-200 bg-gray-100 text-gray-800";
  }
};

// Helper function để lấy text hiển thị cho status
const getStatusText = (status: EConversationStatus) => {
  switch (status) {
    case EConversationStatus.WAITING:
      return "Chờ phản hồi";
    case EConversationStatus.QUEUED:
      return "Hàng đợi";
    case EConversationStatus.INVITED:
      return "Đã mời";
    case EConversationStatus.PROCESSING:
      return "Đang xử lý";
    case EConversationStatus.DONE:
      return "Hoàn thành";
    default:
      return status;
  }
};

export const StatusColumn = ({ row }: StatusColumnProps) => {
  const status = row.getValue("status") as EConversationStatus;

  return <Badge className={getStatusBadgeColor(status)}>{getStatusText(status)}</Badge>;
};
