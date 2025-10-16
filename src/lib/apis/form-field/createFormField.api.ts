import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IFormField, EInputType } from "@/lib/types/form-field";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface ICreateFormFieldRequest {
  formId: string;
  fieldName: string;
  label: string;
  inputType: EInputType;
  required: boolean;
  options?: string[];
  order: number;
}

export const createFormField = async (axiosInstance: AxiosInstance, data: ICreateFormFieldRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateFormField(data);
  }

  const response: IApiResponse<IFormField> = await axiosInstance.post(`/form-fields`, data);
  return response.data;
};

// Mock functions
const getMockCreateFormField = async (data: ICreateFormFieldRequest) => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Tạo form field mới
    const newFormField: IFormField = {
      _id: `form-field-${Date.now()}`,
      formId: data.formId,
      fieldName: data.fieldName,
      label: data.label,
      inputType: data.inputType,
      required: data.required,
      options: data.options || null,
      order: data.order,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return newFormField;
  } catch (error) {
    console.error("Error creating mock form field:", error);
    throw new Error("Failed to create mock form field");
  }
};
