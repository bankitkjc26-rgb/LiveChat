export interface IVisitor {
  _id: string;
  username: string;
  vip: string | null;
  vipNumber: number | null;
  fullName: string | null;
  avatarUrl: string | null;
  isValidPhone: boolean | null;
  createdAt: string;
  updatedAt: string;
}
