import { IAssignmentModeSetting } from "@/lib/types/assignment-mode-setting";
import { IApiResponse } from "@/lib/types/api-response";
import { AxiosInstance } from "axios";
import { IS_MOCK_DATA } from "@/lib/constants/config";

/**
 * Lấy cài đặt assignment mode hiện tại
 */
export const getAssignmentModeSetting = async (axiosInstance: AxiosInstance): Promise<IAssignmentModeSetting> => {
  if (IS_MOCK_DATA) {
    return getMockAssignmentModeSetting();
  }

  const response: IApiResponse<IAssignmentModeSetting> = await axiosInstance.get(`/assignment-mode-setting`);
  return response.data;
};

// Mock functions
const getMockAssignmentModeSetting = async (): Promise<IAssignmentModeSetting> => {
  const response = await fetch("/__mocks__/assignment-mode-settings.json");
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const settings: IAssignmentModeSetting[] = await response.json();

  // Lấy setting đầu tiên (thường chỉ có 1 setting)
  const setting = settings[0];
  if (!setting) {
    throw new Error("Assignment mode setting not found");
  }

  return setting;
};
