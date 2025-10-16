import { IRole } from "./role";

export interface IUser {
  _id: string;
  fullName: string;
  username: string;
  email: string;
  avatarUrl: string | null;
  role: IRole | null;
  isFirstLogin: boolean;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}
