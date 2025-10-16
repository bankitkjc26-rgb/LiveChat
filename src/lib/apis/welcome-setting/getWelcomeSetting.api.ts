import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IWelcomeSetting } from "@/lib/types/welcome-setting";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getWelcomeSetting = async (axiosInstance: AxiosInstance): Promise<IWelcomeSetting> => {
  if (IS_MOCK_DATA) {
    return getMockWelcomeSetting();
  }

  const response: IApiResponse<IWelcomeSetting> = await axiosInstance.get("/welcome-setting");
  return response.data;
};

// Mock function
const getMockWelcomeSetting = async (): Promise<IWelcomeSetting> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    _id: "welcome-setting-1",
    logoUrl: null,
    headerTitle: "Chào mừng bạn đến với KLive!",
    messageTop: "Xin chào! Chúng tôi rất vui khi được hỗ trợ bạn.",
    messageBottom: "Vui lòng nhập thông tin để bắt đầu cuộc trò chuyện.",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
};
