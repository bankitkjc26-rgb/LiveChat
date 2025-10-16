import { IFormField } from "./form-field";

export interface IForm {
  _id: string;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  fields: IFormField[];
}
