import { IPermission } from "./permission";

export interface IRole {
  _id: string;
  name: string;
  permissions: IPermission[];
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}
