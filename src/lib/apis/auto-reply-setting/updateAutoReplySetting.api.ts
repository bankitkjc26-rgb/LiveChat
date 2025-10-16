import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IAutoReplySetting, IUpdateAutoReplySettingRequest } from "@/lib/types/auto-reply-setting";
import { IS_MOCK_DATA } from "@/lib/constants/config";

/**
 * Cập nhật cài đặt auto reply
 */
export const updateAutoReplySetting = async (
  axiosInstance: AxiosInstance,
  data: IUpdateAutoReplySettingRequest,
): Promise<IAutoReplySetting> => {
  if (IS_MOCK_DATA) {
    return getMockUpdateAutoReplySetting(data);
  }

  const response: IApiResponse<IAutoReplySetting> = await axiosInstance.patch("/auto-reply-setting", data);
  return response.data;
};

// Mock functions
const getMockUpdateAutoReplySetting = async (data: IUpdateAutoReplySettingRequest): Promise<IAutoReplySetting> => {
  try {
    const response = await fetch("/__mocks__/auto-reply-settings.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const settings: IAutoReplySetting[] = await response.json();

    // Lấy setting đầu tiên để cập nhật
    const currentSetting = settings[0];
    if (!currentSetting) {
      throw new Error("Auto reply setting not found");
    }

    // Cập nhật setting với data mới
    const updatedSetting: IAutoReplySetting = {
      ...currentSetting,
      welcomeMessage: {
        ...currentSetting.welcomeMessage,
        ...data.welcomeMessage,
      },
      awayMessage: {
        ...currentSetting.awayMessage,
        ...data.awayMessage,
      },
      holdMessage: {
        ...currentSetting.holdMessage,
        ...data.holdMessage,
      },
      updatedAt: new Date().toISOString(),
    };

    return updatedSetting;
  } catch (error) {
    console.error("Error updating mock auto reply setting:", error);
    throw new Error("Failed to update auto reply setting");
  }
};
