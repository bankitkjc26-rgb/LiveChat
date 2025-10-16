import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IFormField } from "@/lib/types/form-field";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetFormFieldsParams {
  formId: string;
  page?: number;
  limit?: number;
  search?: string;
}

export const getFormFields = async (axiosInstance: AxiosInstance, params: IGetFormFieldsParams) => {
  if (IS_MOCK_DATA) {
    return getMockFormFields(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IFormField>> = await axiosInstance.get(`/form-fields`, {
    params,
  });
  return response.data;
};

// Mock functions
const getMockFormFields = async (params: IGetFormFieldsParams) => {
  try {
    const response = await fetch("/__mocks__/form-fields.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const allFormFields: IFormField[] = await response.json();

    // Filter fields by formId
    const formFields: IFormField[] = allFormFields.filter((field) => field.formId === params.formId);

    // Xử lý search
    let filteredFields = formFields;
    if (params.search) {
      filteredFields = formFields.filter(
        (field: IFormField) =>
          field.fieldName.toLowerCase().includes(params.search!.toLowerCase()) ||
          field.label.toLowerCase().includes(params.search!.toLowerCase()),
      );
    }

    // Pagination
    const { page = 1, limit = 10 } = params;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = filteredFields.slice(startIndex, endIndex);

    return {
      items,
      pagination: {
        page,
        limit,
        totalPage: Math.ceil(filteredFields.length / limit),
        totalItems: filteredFields.length,
      },
    };
  } catch (error) {
    console.error("Error loading mock form fields:", error);
    return {
      items: [],
      pagination: {
        page: 1,
        limit: 10,
        totalPage: 0,
        totalItems: 0,
      },
    };
  }
};
