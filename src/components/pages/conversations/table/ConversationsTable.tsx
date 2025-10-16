"use client";

import { EConversationStatus } from "@/lib/types/conversations";
import { ConversationsTableContainer } from "./ConversationsTableContainer";

interface ConversationsTableProps {
  status?: EConversationStatus;
}

export const ConversationsTable = ({ status }: ConversationsTableProps) => {
  return <ConversationsTableContainer status={status} />;
};
