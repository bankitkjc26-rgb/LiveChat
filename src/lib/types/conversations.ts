import { IMessage } from "./message";
import { IUser } from "./user";
import { IVisitor } from "./visitors";

export enum EConversationStatus {
  WAITING = "waiting", // Chờ phản hồi
  QUEUED = "queued", // Hàng đợi
  INVITED = "invited", // Đã mời
  PROCESSING = "processing", // Đang xử lý
  DONE = "done", // Hoàn thành
}

export interface IConversation {
  _id: string;
  status: EConversationStatus;
  lastReadSeq: number;
  lastReadSeqPerUser: Record<string, number>;
  lastMessage: IMessage | null;
  lastMessageSeq: number | null;
  visitor: IVisitor;
  agent: IUser | null;
  createdAt: string;
  ipAddress: string | null;
  userAgent: string | null;
}
