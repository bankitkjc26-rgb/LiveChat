export enum EInputType {
  TEXT = "text",
  TEXTAREA = "textarea",
  EMAIL = "email",
  PHONE = "phone",
  ATTACHMENT = "attachment",
  SELECT = "select",
  SINGLE_CHOICE = "single_choice",
  MULTI_CHOICE = "multiple_choice",
  RATING = "rating",
  NONE = "none",
}

export interface IFormField {
  _id: string;
  formId: string;
  fieldName: string;
  label: string;
  inputType: EInputType;
  required: boolean;
  options: string[] | null;
  order: number;
  createdAt: string;
  updatedAt: string;
}
