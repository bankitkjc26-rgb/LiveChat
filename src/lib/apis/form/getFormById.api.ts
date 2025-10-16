import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IForm } from "@/lib/types/form";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getFormById = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockFormById(id);
  }

  const response: IApiResponse<IForm> = await axiosInstance.get(`/forms/${id}`);
  return response.data;
};

// Mock functions
const getMockFormById = async (id: string) => {
  try {
    const response = await fetch("/__mocks__/scenario-forms.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const forms: IForm[] = await response.json();

    // Tìm form theo ID
    const form = forms.find((f: IForm) => f._id === id);

    if (!form) {
      throw new Error("Form not found");
    }

    return form;
  } catch (error) {
    console.error("Error loading mock form by id:", error);
    throw new Error("Failed to load form");
  }
};
