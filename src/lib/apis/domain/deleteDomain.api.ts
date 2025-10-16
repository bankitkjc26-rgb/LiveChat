import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const deleteDomain = async (axiosInstance: AxiosInstance, id: string) => {
  if (IS_MOCK_DATA) {
    return getMockDeleteDomain(id);
  }

  const response: IApiResponse<{ success: boolean }> = await axiosInstance.delete(`/domains/${id}`);
  return response.data;
};

// Mock functions
const getMockDeleteDomain = async (id: string) => {
  try {
    const response = await fetch("/__mocks__/domains.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const domains = await response.json();

    const domainIndex = domains.findIndex((domain: any) => domain._id === id);
    if (domainIndex === -1) {
      throw new Error(`Domain with ID ${id} not found`);
    }

    // Kiểm tra nếu domain là default thì không cho phép xóa
    if (domains[domainIndex].isDefault) {
      throw new Error("Cannot delete default domain");
    }

    return { success: true, message: "Domain deleted successfully" };
  } catch (error) {
    console.error("Error deleting mock domain:", error);
    throw new Error("Failed to delete mock domain");
  }
};
