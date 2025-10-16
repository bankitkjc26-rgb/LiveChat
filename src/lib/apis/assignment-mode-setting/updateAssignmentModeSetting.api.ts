import { IAssignmentModeSetting } from "@/lib/types/assignment-mode-setting";
import { IApiResponse } from "@/lib/types/api-response";
import { AxiosInstance } from "axios";
import { IS_MOCK_DATA } from "@/lib/constants/config";

/**
 * Cập nhật cài đặt assignment mode
 */
export const updateAssignmentModeSetting = async (
  axiosInstance: AxiosInstance,
  data: Partial<IAssignmentModeSetting>,
): Promise<IAssignmentModeSetting> => {
  if (IS_MOCK_DATA) {
    return getMockUpdateAssignmentModeSetting(data);
  }

  const response: IApiResponse<IAssignmentModeSetting> = await axiosInstance.patch(`/assignment-mode-setting`, data);
  return response.data;
};

// Mock functions
const getMockUpdateAssignmentModeSetting = async (
  data: Partial<IAssignmentModeSetting>,
): Promise<IAssignmentModeSetting> => {
  try {
    const response = await fetch("/__mocks__/assignment-mode-settings.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const settings: IAssignmentModeSetting[] = await response.json();

    // Lấy setting đầu tiên để cập nhật
    const currentSetting = settings[0];
    if (!currentSetting) {
      throw new Error("Assignment mode setting not found");
    }

    // Cập nhật setting với data mới
    const updatedSetting: IAssignmentModeSetting = {
      ...currentSetting,
      ...data,
    };

    return updatedSetting;
  } catch (error) {
    console.error("Error updating mock assignment mode setting:", error);
    throw new Error("Failed to update assignment mode setting");
  }
};
