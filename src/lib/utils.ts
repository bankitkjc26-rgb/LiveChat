import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, isToday, isYesterday, isThisWeek } from "date-fns";
import { vi } from "date-fns/locale";
import { EContentType, IMessage } from "@/lib/types/message";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatMessageCreatedAt(createdAt: string) {
  const date = new Date(createdAt);

  // Kiểm tra từng khoảng thời gian
  if (isToday(date)) {
    return format(date, "HH:mm", { locale: vi });
  }

  if (isYesterday(date)) {
    return "Hôm qua";
  }

  if (isThisWeek(date)) {
    return format(date, "EEEE", { locale: vi });
  }

  // Nếu lâu hơn 1 tuần, hiển thị ngày/tháng
  return format(date, "dd/MM", { locale: vi });
}

export function formatMessageDisplay(message: IMessage | null) {
  if (!message) return "Chưa có tin nhắn";

  switch (message.contentType) {
    case EContentType.TEXT:
      return `${message.sender.fullName}: ${message.content}`;
    case EContentType.ATTACHMENT:
      return `${message.sender.fullName}: [Đính kèm]`;
    case EContentType.NOTIFICATION:
      return `${message.sender.fullName}: ${message.content}`;
    case EContentType.SCENARIO:
      return `${message.sender.fullName}: [Tùy chọn]`;
    case EContentType.SCENARIO_NODE:
      return `${message.sender.fullName}: [Tùy chọn]`;
    case EContentType.EXECUTED_SCENARIO_NODE:
      return `${message.sender.fullName}: [Tùy chọn]`;
    default:
      return "Chưa có tin nhắn";
  }
}
