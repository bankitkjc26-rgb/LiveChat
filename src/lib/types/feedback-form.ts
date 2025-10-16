import { IForm } from "./form";

export interface IFeedbackForm {
  _id: string;
  message: string;
  isActive: boolean;
  formId: string | null;
  form: IForm | null;
  createdAt: string;
  updatedAt: string;
}

export interface IUpdateFeedbackFormSettingRequest {
  message: string;
  isActive: boolean;
  formId: string | null;
}
