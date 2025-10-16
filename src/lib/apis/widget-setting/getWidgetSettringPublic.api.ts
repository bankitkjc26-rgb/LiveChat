import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IWidget } from "@/lib/types/widget";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const getWidgetSettingPublic = async (axiosInstance: AxiosInstance): Promise<IWidget> => {
  if (IS_MOCK_DATA) {
    return getMockWidgetConfig();
  }

  const response: IApiResponse<IWidget> = await axiosInstance.get("/widget-setting/public");
  return response.data;
};

// Mock functions
const getMockWidgetConfig = async (): Promise<IWidget> => {
  const response = await fetch("/__mocks__/widget-settings.json");
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const configs: IWidget[] = await response.json();

  // Lấy config đầu tiên (thường chỉ có 1 config)
  const config = configs[0];
  if (!config) {
    throw new Error(`Widget config not found`);
  }

  return config;
};
