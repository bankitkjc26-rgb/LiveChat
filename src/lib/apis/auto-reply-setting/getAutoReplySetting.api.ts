import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IAutoReplySetting } from "@/lib/types/auto-reply-setting";
import { IS_MOCK_DATA } from "@/lib/constants/config";

/**
 * Lấy cài đặt auto reply hiện tại
 */
export const getAutoReplySetting = async (axiosInstance: AxiosInstance): Promise<IAutoReplySetting> => {
  if (IS_MOCK_DATA) {
    return getMockAutoReplySetting();
  }

  const response: IApiResponse<IAutoReplySetting> = await axiosInstance.get("/auto-reply-setting");
  return response.data;
};

// Mock functions
const getMockAutoReplySetting = async (): Promise<IAutoReplySetting> => {
  try {
    const response = await fetch("/__mocks__/auto-reply-settings.json");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const settings: IAutoReplySetting[] = await response.json();

    // Lấy setting đầu tiên (thường chỉ có 1 setting)
    const setting = settings[0];
    if (!setting) {
      throw new Error("Auto reply setting not found");
    }

    return setting;
  } catch (error) {
    console.error("Error loading mock auto reply setting:", error);
    // Return default setting nếu có lỗi
    return {
      _id: "default-auto-reply-setting",
      deletedAt: null,
      isDeleted: false,
      welcomeMessage: {
        isEnabled: true,
        content: "Xin chào! 👋 Cảm ơn bạn đã liên hệ với chúng tôi.",
        contentType: "text",
      },
      awayMessage: {
        isEnabled: true,
        content: "Xin lỗi, hiện tại chúng tôi đang ngoài giờ làm việc.",
        contentType: "text",
      },
      holdMessage: {
        isEnabled: true,
        content: "Cảm ơn bạn đã kiên nhẫn chờ đợi.",
        contentType: "text",
        holdTimeSeconds: 30,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }
};
