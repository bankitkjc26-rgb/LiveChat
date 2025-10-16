import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IPaginatedListByOffset } from "@/lib/types/pagination";
import { IForm } from "@/lib/types/form";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IGetFormsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export const getForms = async (axiosInstance: AxiosInstance, params: IGetFormsParams = {}) => {
  if (IS_MOCK_DATA) {
    return getMockForms(params);
  }

  const response: IApiResponse<IPaginatedListByOffset<IForm>> = await axiosInstance.get("/forms", {
    params,
  });
  return response.data;
};

// Mock functions
const getMockForms = async (params: IGetFormsParams = {}) => {
  try {
    const response = await fetch("/__mocks__/scenario-forms.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const forms: IForm[] = await response.json();

    // Xử lý search
    let filteredForms = forms;
    if (params.search) {
      filteredForms = forms.filter(
        (form: IForm) =>
          form.name.toLowerCase().includes(params.search!.toLowerCase()) ||
          (form.description && form.description.toLowerCase().includes(params.search!.toLowerCase())),
      );
    }

    // Pagination
    const { page = 1, limit = 10 } = params;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const items = filteredForms.slice(startIndex, endIndex);

    return {
      items,
      pagination: {
        page,
        limit,
        totalPage: Math.ceil(filteredForms.length / limit),
        totalItems: filteredForms.length,
      },
    };
  } catch (error) {
    console.error("Error loading mock forms:", error);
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
