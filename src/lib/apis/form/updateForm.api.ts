import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IForm } from "@/lib/types/form";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export interface IUpdateFormRequest {
  name?: string;
  description?: string;
  isActive?: boolean;
}

export const updateForm = async (axiosInstance: AxiosInstance, id: string, data: IUpdateFormRequest) => {
  if (IS_MOCK_DATA) {
    return getMockUpdateForm(id, data);
  }

  const response: IApiResponse<IForm> = await axiosInstance.patch(`/forms/${id}`, data);
  return response.data;
};

// Mock functions
const getMockUpdateForm = async (id: string, data: IUpdateFormRequest) => {
  try {
    const response = await fetch("/__mocks__/scenario-forms.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const forms: IForm[] = await response.json();

    // Tìm form cần cập nhật
    const existingForm = forms.find((form: IForm) => form._id === id);
    if (!existingForm) {
      throw new Error("Form not found");
    }

    // Cập nhật form
    const updatedForm: IForm = {
      ...existingForm,
      name: data.name ?? existingForm.name,
      description: data.description ?? existingForm.description,
      isActive: data.isActive ?? existingForm.isActive,
      updatedAt: new Date().toISOString(),
    };

    return updatedForm;
  } catch (error) {
    console.error("Error updating mock form:", error);
    throw new Error("Failed to update mock form");
  }
};
