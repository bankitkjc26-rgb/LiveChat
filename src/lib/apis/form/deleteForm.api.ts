import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const deleteForm = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteForm(id);
  }

  const response: IApiResponse<{ success: boolean }> = await axiosInstance.delete(`/forms/${id}`);
  return response.data;
};

// Mock functions
const getMockDeleteForm = async (id: string) => {
  try {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      success: true,
    };
  } catch (error) {
    console.error("Error deleting mock form:", error);
    throw new Error("Failed to delete mock form");
  }
};
