import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IWidget } from "@/lib/types/widget";
import { IS_MOCK_DATA } from "@/lib/constants/config";

/**
 * Cập nhật cấu hình widget theo license ID
 */
export const updateWidgetSetting = async (axiosInstance: AxiosInstance, config: Partial<IWidget>): Promise<IWidget> => {
  if (IS_MOCK_DATA) {
    return getMockUpdateWidgetConfig(config);
  }

  const response: IApiResponse<IWidget> = await axiosInstance.patch("/widget-setting", config);
  return response.data;
};

// Mock functions
const getMockUpdateWidgetConfig = async (config: Partial<IWidget>): Promise<IWidget> => {
  const response = await fetch("/__mocks__/widget-settings.json");
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const configs: IWidget[] = await response.json();

  // Lấy config đầu tiên để cập nhật
  const currentConfig = configs[0];
  if (!currentConfig) {
    throw new Error(`Widget config not found`);
  }

  // Cập nhật config với data mới
  const updatedConfig: IWidget = {
    ...currentConfig,
    ...config,
  };

  return updatedConfig;
};
