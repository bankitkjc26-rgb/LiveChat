import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IFormField, EInputType } from "@/lib/types/form-field";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IUpdateFormFieldRequest {
  fieldName?: string;
  label?: string;
  inputType?: EInputType;
  required?: boolean;
  options?: string[];
  order?: number;
}

export const updateFormField = async (axiosInstance: AxiosInstance, fieldId: string, data: IUpdateFormFieldRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateFormField(fieldId, data);
  }

  const response: IApiResponse<IFormField> = await axiosInstance.patch(`/form-fields/${fieldId}`, data);
  return response.data;
};

// Mock functions
const getMockUpdateFormField = async (fieldId: string, data: IUpdateFormFieldRequest) => {
  try {
    const response = await fetch("/__mocks__/form-fields.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const allFormFields: IFormField[] = await response.json();

    // Tìm form field cần cập nhật
    const existingField = allFormFields.find((field) => field._id === fieldId);

    if (!existingField) {
      throw new Error("Form field not found");
    }

    // Cập nhật form field
    const updatedFormField: IFormField = {
      ...existingField,
      fieldName: data.fieldName ?? existingField.fieldName,
      label: data.label ?? existingField.label,
      inputType: data.inputType ?? existingField.inputType,
      required: data.required ?? existingField.required,
      options: data.options ?? existingField.options,
      order: data.order ?? existingField.order,
      updatedAt: new Date().toISOString(),
    };

    return updatedFormField;
  } catch (error) {
    console.error("Error updating mock form field:", error);
    throw new Error("Failed to update mock form field");
  }
};
