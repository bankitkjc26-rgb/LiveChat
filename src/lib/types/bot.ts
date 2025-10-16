export interface IBot {
  _id: string;
  fullName: string;
  avatarUrl: string | null;
  description: string | null;
  type: "system" | "AI";
  createdAt: string;
  updatedAt: string;
}

export interface IUpdateBotRequest {
  fullName?: string;
  avatarUrl?: string;
}

export interface IGetBotsParams {
  page?: number;
  limit?: number;
  search?: string;
}
