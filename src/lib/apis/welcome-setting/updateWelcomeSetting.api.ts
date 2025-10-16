import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IWelcomeSetting } from "@/lib/types/welcome-setting";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const updateWelcomeSetting = async (
  axiosInstance: AxiosInstance,
  data: Partial<IWelcomeSetting>,
): Promise<IWelcomeSetting> => {
  if (IS_MOCK_DATA) {
    return getMockUpdateWelcomeSetting(data);
  }

  const response: IApiResponse<IWelcomeSetting> = await axiosInstance.patch("/welcome-setting", data);
  return response.data;
};

// Mock function
const getMockUpdateWelcomeSetting = async (data: Partial<IWelcomeSetting>): Promise<IWelcomeSetting> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const currentSetting = {
    _id: "welcome-setting-1",
    logoUrl: null,
    headerTitle: "Chào mừng bạn đến với KLive!",
    messageTop: "Xin chào! Chúng tôi rất vui khi được hỗ trợ bạn.",
    messageBottom: "Vui lòng nhập thông tin để bắt đầu cuộc trò chuyện.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  return {
    ...currentSetting,
    ...data,
    updatedAt: new Date().toISOString(),
  };
};
