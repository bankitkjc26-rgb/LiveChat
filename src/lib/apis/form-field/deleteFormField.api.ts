import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const deleteFormField = async (axiosInstance: AxiosInstance, fieldId: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteFormField(fieldId);
  }

  const response: IApiResponse<{ success: boolean }> = await axiosInstance.delete(`/form-fields/${fieldId}`);
  return response.data;
};

// Mock functions
const getMockDeleteFormField = async (fieldId: string) => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      success: true,
    };
  } catch (error) {
    console.error("Error deleting mock form field:", error);
    throw new Error("Failed to delete mock form field");
  }
};
