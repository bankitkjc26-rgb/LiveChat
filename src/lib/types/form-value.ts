import { IFile } from "./file";
import { EInputType } from "./form-field";

type IAttachment = {
  images: IFile[];
  files: IFile[];
};

type IValue =
  | {
      inputType: EInputType.ATTACHMENT;
      value: IAttachment;
    }
  | {
      inputType:
        | EInputType.TEXT
        | EInputType.EMAIL
        | EInputType.PHONE
        | EInputType.TEXTAREA
        | EInputType.SELECT
        | EInputType.SINGLE_CHOICE
        | EInputType.MULTI_CHOICE;
      value: string;
    }
  | {
      inputType: EInputType.NONE;
      value: null;
    }
  | {
      inputType: EInputType.RATING;
      value: number;
    };

export type IFormValue = IValue & {
  fieldName: string;
  label: string;
  order: number;
};
