import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IForm } from "@/lib/types/form";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface ICreateFormRequest {
  name: string;
  description?: string;
  isActive?: boolean;
}

export const createForm = async (axiosInstance: AxiosInstance, data: ICreateFormRequest) => {
  if (IS_MOCK_DATA) {
    return getMockCreateForm(data);
  }

  const response: IApiResponse<IForm> = await axiosInstance.post("/forms", data);
  return response.data;
};

// Mock functions
const getMockCreateForm = async (data: ICreateFormRequest) => {
  try {
    const response = await fetch("/__mocks__/scenario-forms.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const forms: IForm[] = await response.json();

    // Tạo form mới
    const newForm: IForm = {
      _id: "form-new-" + Date.now(),
      name: data.name,
      description: data.description || null,
      isActive: data.isActive ?? true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      fields: [],
    };

    return newForm;
  } catch (error) {
    console.error("Error creating mock form:", error);
    throw new Error("Failed to create mock form");
  }
};
