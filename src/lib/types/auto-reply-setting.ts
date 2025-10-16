// Type definitions cho Auto Reply Settings
export interface IAutoReplyMessageType {
  isEnabled: boolean;
  content: string;
  contentType: "text";
}

export interface IAutoReplyHoldMessageType extends IAutoReplyMessageType {
  holdTimeSeconds: number;
}

export interface IAutoReplySetting {
  _id: string;
  deletedAt: string | null;
  isDeleted: boolean;
  welcomeMessage: IAutoReplyMessageType;
  awayMessage: IAutoReplyMessageType;
  holdMessage: IAutoReplyHoldMessageType;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

// Type cho việc cập nhật Auto Reply Setting
export interface IUpdateAutoReplySettingRequest {
  welcomeMessage?: Partial<IAutoReplyMessageType>;
  awayMessage?: Partial<IAutoReplyMessageType>;
  holdMessage?: Partial<IAutoReplyHoldMessageType>;
}
