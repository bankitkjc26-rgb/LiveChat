export interface IScenario {
  _id: string;
  code: string;
  name: string;
  description: string | null;
  tags: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
