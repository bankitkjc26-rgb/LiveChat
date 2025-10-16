"use client";

import { createContext, useContext } from "react";
import { IConversation } from "@/lib/types/conversations";

type ConversationContextType = {
  conversation: IConversation;
};

const ConversationContext = createContext<ConversationContextType | null>(null);

export const ConversationProvider = ({
  children,
  conversation,
}: {
  children: React.ReactNode;
  conversation: IConversation;
}) => {
  return <ConversationContext.Provider value={{ conversation }}>{children}</ConversationContext.Provider>;
};

export const useConversation = () => {
  const context = useContext(ConversationContext);
  if (!context) {
    throw new Error("useConversation must be used within a ConversationProvider");
  }
  return context;
};
