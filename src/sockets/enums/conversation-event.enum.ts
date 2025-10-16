export enum EC2SConversationEvent {
  CONVERSATION_JOIN_ROOM = "c2s:conversation-join-room",
  CONVERSATION_LEAVE_ROOM = "c2s:conversation-leave-room",
}

export enum ES2CConversationEvent {
  RECV_CONVERSATION_CREATED = "s2c:recv-conversation-created",
  RECV_CONVERSATION_UPDATED = "s2c:recv-conversation-updated",
}
